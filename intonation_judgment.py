"""
语调判断任务（E-Prime「IF2_2026」→ PsychoPy 复刻）· 本地运行主程序

运行方式（推荐用 PsychoPy 自带的 Python）：
    "D:\\PsychoPy\\python.exe" intonation_judgment.py
或双击同目录 run_experiment.bat

命令行参数（可省略，省略则弹窗询问）：
    --participant 101   被试编号（决定 版本1–4 与 键位系统 A/B，见 assignment.csv）
    --session 1         场次
    --list 3            强制指定版本 1–4（调试用，一般不用）
    --windowed          窗口模式（调试用，默认全屏）
    --dry-run           只打印试次计划，不开窗口
    --autotest          自动自检（时长为正常的 1/20，自动按键）

流程（对应 E-Prime 原程序）：
    指导语（按系统 A/B 显示 1_SQ.png / 2_QS.png，Enter 继续）
    → 练习 8 试次（随机顺序、带 正确/错误 反馈，每题前有哔声）
    → 练习结束屏 5_Pra_end.png（1=进入正式 / 2=重新练习）→ 提示屏 6_Exp.png（空格）
    → 512 试次 = 8 小段×64，每 2 小段（=1 部分，共 4 部分）后休息屏 7_break.png → 8_end.png

每试次时间线（与 E-Prime 运行日志反推值一致）：
    哔声 0.1 s → 音频 → 1.0 s 空白 → “+” 0.5 s → 反应屏（3_SQ.png / 4_QS.png，≤2.0 s）→ 0.4 s 空白

键位（左=1、右=2，按屏幕符号位置）：
    系统 A（奇数号被试，反应屏 。左 ？右）：1=陈述句  2=疑问句
    系统 B（偶数号被试，反应屏 ？左 。右）：1=疑问句  2=陈述句
"""

import argparse
import csv
import os
import random
import sys
import time
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
RES = os.path.join(HERE, "resources")
AUD = os.path.join(RES, "audio")
DATA_DIR = os.path.join(HERE, "data")

# ----------------------------------------------------------------------------
# 时间参数（按 E-Prime 日志反推；要改时序只改这里）
# ----------------------------------------------------------------------------
CFG = dict(
    pause_after_audio=1.000,   # 句子结束后 1 s 停顿
    fixation=0.500,            # “+” 注视点
    resp_window=2.000,         # 四声调符号呈现窗口，按键即结束
    iti=0.400,                 # 试次间空白
    fb_duration=2.000,         # 练习反馈屏
    beep_lead=True,            # 每试次开始前播放哔声
    beep_buffer=0.000,         # 哔声结束后的额外静默
    blocks_per_part=2,         # 每部分 2 小段
    trials_per_block=64,       # 每小段 64 试次
    n_practice=8,
)

KEYS = {"1": "1", "2": "2",
        "num_1": "1", "num_2": "2"}
RESP_KEYLIST = list(KEYS.keys())

AUTOTEST = False
SCALE = 1.0

COLS = ["participant", "session", "date", "time", "Ver", "Sys", "listNo", "listName", "phase", "event",
        "part", "blockcount", "trialcount", "trialinblock", "stimuNO", "Group",
        "VTone", "OTone", "Focus", "Inton", "Wav", "s", "StiDuration",
        "Answer", "AnsKey", "CorrectKey", "CorrectKey_B", "RespImg", "Subj", "Verb", "Obj", "Sentence",
        "resp", "respKey", "acc", "rt",
        "t_audio_onset", "t_blank_onset", "t_fix_onset", "t_resp_onset", "t_fb_onset",
        "t_trial_end", "trial_dur", "audioDur", "feedback",
        "frameRate", "winSize", "t_abs"]


# ----------------------------------------------------------------------------
# 条件文件
# ----------------------------------------------------------------------------

def load_csv(name):
    with open(os.path.join(RES, name), "r", encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))


IMG = {"A": {"Instruction": "1_SQ.png", "RespImg": "3_SQ.png"},
       "B": {"Instruction": "2_QS.png", "RespImg": "4_QS.png"}}


def assign_group(participant, forced=None):
    """被试分配表：版本 = (ID-1)%8//2+1；系统 = ID 奇→A、偶→B；ID>32 循环。"""
    table = load_csv("assignment.csv")
    pid = int("".join(ch for ch in str(participant) if ch.isdigit()) or "0")
    row = dict(table[((pid - 1) % len(table))]) if pid else dict(table[0])
    if forced:
        txt = "".join(ch for ch in str(forced) if ch.isdigit())
        if txt in ("1", "2", "3", "4"):
            row["Ver"] = txt
        elif txt:
            print("提示：版本参数 '%s' 不是 1-4，已改为按被试编号自动分配。" % forced)
    row["ID"] = pid or 1
    row["Sys"] = "A" if int(row["ID"]) % 2 else "B"
    row["RespImg"] = IMG[row["Sys"]]["RespImg"]
    row["Instruction"] = IMG[row["Sys"]]["Instruction"]
    row["ansc"] = int(row["ansc"])
    row["ansq"] = int(row["ansq"])
    return row


def pick_answer(rows, sysn):
    for r in rows:
        r["AnsKey"] = r["AnsA"] if sysn == "A" else r["AnsB"]
    return rows


def plan_trials(ver, sysn="A"):
    rows = [dict(r) for r in load_csv("list%d.csv" % int(ver))]
    rows.sort(key=lambda r: int(r["Trialcount"]))
    return pick_answer(rows, sysn)


def plan_practice(sysn="A"):
    rows = load_csv("practice_trials.csv")
    random.shuffle(rows)              # E-Prime 的 PracList 每次运行皆随机
    return pick_answer(rows, sysn)


def audio_path(rel):
    return os.path.join(AUD, rel.replace("/", os.sep))


# ----------------------------------------------------------------------------
# 干运行自检
# ----------------------------------------------------------------------------

def dry_run(participant, group):
    rows = plan_trials(group["Ver"], group["Sys"])
    print("被试 %s → 版本%d / 系统 %s（反应屏 %s），正式试次 %d 个"
          % (participant, int(group["Ver"]), group["Sys"], group["RespImg"], len(rows)))
    blocks = {}
    for r in rows:
        blocks.setdefault(int(r["Blockcount"]), []).append(r)
    for b in sorted(blocks):
        part = (b - 1) // CFG["blocks_per_part"] + 1
        print("  小段 %d（部分 %d）：%2d 试次 | 首 %s | 末 %s"
              % (b, part, len(blocks[b]), blocks[b][0]["Wav"], blocks[b][-1]["Wav"]))
    prac = plan_practice(group["Sys"])
    missing = [r["audio"] for r in rows + prac if not os.path.exists(audio_path(r["audio"]))]
    print("音频缺失：%d" % len(missing))
    print("Focus 分布：", dict(Counter(r["Focus"] for r in rows)))
    print("Inton 分布：", dict(Counter(r["Inton"] for r in rows)))
    print("答案键分布：", dict(Counter(r["AnsKey"] for r in rows)))
    print("音高（VTone×OTone）组合数：", len(set((r["VTone"], r["OTone"]) for r in rows)))
    print("练习 8 试次（本次随机顺序）：")
    for r in prac:
        print("   #%s %-30s %s 答案 %s" % (r["Trialcount"], r["Wav"], r["Inton"], r["AnsKey"]))
    return not missing


# ----------------------------------------------------------------------------
# 数据写入
# ----------------------------------------------------------------------------

class DataSink(object):
    def __init__(self, path):
        self.f = open(path, "w", newline="", encoding="utf-8-sig")
        self.w = csv.DictWriter(self.f, fieldnames=COLS, extrasaction="ignore")
        self.w.writeheader()
        self.f.flush()

    def write(self, row):
        self.w.writerow({c: row.get(c, "") for c in COLS})
        self.f.flush()

    def close(self):
        try:
            self.f.close()
        except Exception:
            pass


# ----------------------------------------------------------------------------
# 主流程
# ----------------------------------------------------------------------------

def run(participant, session, group, windowed=False):
    ver = int(group["Ver"])
    sysn = group["Sys"]
    from psychopy import core, event, sound, visual

    sd = lambda x: x * SCALE          # 时长缩放（autotest 用）

    win = visual.Window(size=(1024, 576) if (windowed or AUTOTEST) else (1920, 1080),
                        fullscr=not (windowed or AUTOTEST), color="white", units="pix",
                        allowGUI=False)
    win.mouseVisible = False
    try:
        fps = win.getActualFrameRate(nIdentical=10, nMaxFrames=60 if AUTOTEST else 120) or 0
    except Exception:
        fps = 0
    win_size = "%dx%d" % tuple(win.size)

    def full(name):
        return visual.ImageStim(win, image=os.path.join(RES, name), units="pix",
                                size=(win.size[0], win.size[1]))

    def make_text(text, height=40, color="black", pos=(0, 0)):
        kw = dict(win=win, text=text, color=color, units="pix", height=height,
                  alignHoriz="center", alignVert="center", pos=pos)
        for fam in ("Microsoft YaHei", "SimHei", "Noto Sans CJK SC", "Arial Unicode MS"):
            try:
                return visual.TextStim(font=fam, **kw)
            except Exception:
                continue
        return visual.TextStim(**kw)

    fixation = make_text("+", height=64)
    state = {"quit": False}
    fake = {"key": None, "at": 0.0}

    def get_keys(key_list, clock=None):
        """统一取键：autotest 时按脚本自动给键"""
        if AUTOTEST:
            if fake["key"] and clock is not None and clock.getTime() >= fake["at"]:
                k = fake["key"]
                fake["key"] = None
                return [k]
            return []
        return event.getKeys(keyList=list(key_list))

    def hold(stims, duration, allow_quit=True):
        """呈现一组刺激 duration 秒（逐帧 flip）"""
        clock = core.Clock()
        while clock.getTime() < duration:
            for s in stims:
                s.draw()
            win.flip()
            if allow_quit and not AUTOTEST and event.getKeys(keyList=["escape"]):
                state["quit"] = True
                return False
        return True

    def wait_key(key_list, stims, fake_key=None, timeout=None):
        """等到指定按键；返回 (键, 相对呈现起点的 RT)。
        timeout 为 None 表示一直等；否则超时返回 (None, None)。"""
        clock = core.Clock()
        if AUTOTEST and fake_key:
            fake["key"] = fake_key
            fake["at"] = 0.05
        event.clearEvents()          # 丢掉此前排队的所有按键，避免串到本次反应窗
        t0 = None
        while True:
            for s in stims:
                s.draw()
            win.flip()
            if t0 is None:
                t0 = clock.getTime()
            keys = get_keys(list(key_list) + ["escape"], clock)
            if keys:
                for k in keys:
                    if k == "escape":
                        state["quit"] = True
                        return None, None
                    if k in key_list:
                        return k, clock.getTime() - t0
            if state["quit"]:
                return None, None
            if timeout is not None and clock.getTime() >= timeout:
                return None, None

    # 音频缓存（只留最近 3 个，避免 512 个全部驻留内存）
    cache = {}

    def get_sound(rel):
        if rel not in cache:
            cache[rel] = sound.Sound(audio_path(rel))
            if len(cache) > 3:
                cache.pop(next(iter(cache)))
        return cache[rel]

    # 数据文件
    os.makedirs(DATA_DIR, exist_ok=True)
    fname = os.path.join(DATA_DIR, "intjudge_%s_ver%d_%s_%s.csv"
                         % (participant, ver, sysn, time.strftime("%Y%m%d_%H%M%S")))
    sink = DataSink(fname)
    base = dict(participant=participant, session=session,
                date=time.strftime("%Y-%m-%d"), time=time.strftime("%H:%M:%S"),
                Ver=ver, Sys=sysn, listNo=ver, listName="version%d" % ver,
                RespImg=group["RespImg"],
                frameRate=round(fps, 2), winSize=win_size)

    def log(**kw):
        row = dict(base)
        row.update(kw)
        row["t_abs"] = round(time.time(), 3)
        sink.write(row)

    beep = sound.Sound(os.path.join(RES, "Beep.wav"))

    def beep_then_buffer():
        """每试次开始前的提示音（0.1 s）+ 可选缓冲"""
        try:
            beep.stop()
        except Exception:
            pass
        dur = 0.1
        try:
            dur = float(beep.getDuration())
        except Exception:
            pass
        if CFG["beep_lead"]:
            beep.play()
        hold([], sd(dur + CFG["beep_buffer"]))

    def trial(row, phase, idx, block, tib, part=""):
        """单试次"""
        clock = core.Clock()
        beep_then_buffer()
        snd = get_sound(row["audio"])
        try:
            audio_dur = float(snd.getDuration())
        except Exception:
            audio_dur = float(row["StiDuration"]) / 1000.0
        snd.play()
        t_audio = clock.getTime()
        hold([], sd(audio_dur))
        try:
            snd.stop()
        except Exception:
            pass
        t_blank = clock.getTime()

        hold([], sd(CFG["pause_after_audio"]))
        t_fix = clock.getTime()

        hold([fixation], sd(CFG["fixation"]))
        t_resp = clock.getTime()

        stim = full(group["RespImg"])
        resp_key, rt = wait_key(RESP_KEYLIST, [stim],
                                fake_key=str(row["AnsKey"]) if AUTOTEST else None,
                                timeout=CFG["resp_window"])
        resp = KEYS.get(resp_key, "") if resp_key else ""
        t_fb = clock.getTime()
        rt_ms = round(rt * 1000.0, 1) if rt is not None else ""
        acc = 1 if (resp and resp == str(row["AnsKey"]).strip()) else 0

        feedback = ""            # 练习、正式均不给正误反馈
        hold([], sd(CFG["iti"]))
        t_end = clock.getTime()

        log(phase=phase, event="trial", part=part if phase == "exp" else "",
            blockcount=block if phase == "exp" else 0,
            trialcount=idx + 1, trialinblock=tib,
            stimuNO=row.get("stimuNO", ""), Group=row.get("Group", ""),
            VTone=row.get("VTone", ""), OTone=row.get("OTone", ""),
            Focus=row.get("Focus", ""), Inton=row.get("Inton", ""),
            Wav=row.get("Wav", ""), s=row.get("s", ""),
            StiDuration=row.get("StiDuration", ""),
            Answer=row.get("Answer", ""), AnsKey=row.get("AnsKey", ""),
            CorrectKey=row.get("CorrectKey", ""), CorrectKey_B=row.get("CorrectKey_B", ""),
            Subj=row.get("Subj", ""), Verb=row.get("Verb", ""), Obj=row.get("Obj", ""),
            Sentence=row.get("Sentence", ""),
            resp=resp, respKey=resp_key or "", acc=acc,
            rt=rt_ms,
            t_audio_onset=round(t_audio, 4), t_blank_onset=round(t_blank, 4),
            t_fix_onset=round(t_fix, 4), t_resp_onset=round(t_resp, 4),
            t_fb_onset=round(t_fb, 4), t_trial_end=round(t_end, 4),
            trial_dur=round(t_end - t_audio, 4), audioDur=round(audio_dur, 4),
            feedback=feedback.replace("\n", " | "))
        return not state["quit"]

    # ---------------- 1. 指导语 ----------------
    k, rt = wait_key(["return", "space", "num_enter"], [full(group["Instruction"])],
                     fake_key="return")
    log(phase="instruction", event="instruction", resp=k or "", respKey=k or "",
        rt=round(rt * 1000.0, 1) if rt is not None else "")
    if state["quit"]:
        return finish(win, sink, fname)

    # ---------------- 2. 练习（可重做） ----------------
    attempts = 0
    while not state["quit"]:
        attempts += 1
        for i, row in enumerate(plan_practice(sysn)):
            if not trial(row, "practice", i, 0, 0):
                break
        if state["quit"]:
            break

        k, rt = wait_key(["1", "num_1", "2", "num_2"],
                         [full("5_Pra_end.png")], fake_key="1")
        log(phase="practice_end", event="practice_end", resp=k or "", respKey=k or "",
            rt=round(rt, 4) if rt is not None else "")
        if state["quit"]:
            break
        if k in ("1", "num_1") or attempts >= 3:
            break
        # 按 2 → 再来一遍

    # ---------------- 3. 正式实验提示 ----------------
    k, rt = wait_key(["space"], [full("6_Exp.png")], fake_key="space")
    log(phase="exp_intro", event="exp_intro", resp=k or "", respKey=k or "",
        rt=round(rt, 4) if rt is not None else "")
    if state["quit"]:
        return finish(win, sink, fname)

    # ---------------- 4. 正式实验 ----------------
    rows = plan_trials(ver, sysn)
    per_block = CFG["trials_per_block"]
    per_part = per_block * CFG["blocks_per_part"]
    n_parts = len(rows) // per_part

    for idx, row in enumerate(rows):
        if state["quit"]:
            break
        if idx > 0 and idx % per_part == 0:
            part_done = idx // per_part
            k, rt = wait_key(["space"],
                             [full("7_break.png"),
                              make_text("第 %d / %d 部分结束" % (part_done, n_parts),
                                        height=30, pos=(0, -380))],
                             fake_key="space")
            log(phase="break", event="break_%d" % part_done, part=part_done,
                resp=k or "", respKey=k or "",
                rt=round(rt, 4) if rt is not None else "")
            if state["quit"]:
                break
        if not trial(row, "exp", int(row["Trialcount"]) - 1, int(row["Blockcount"]),
                     int(row["TrialInBlock"]), (int(row["Blockcount"]) - 1) // CFG["blocks_per_part"] + 1):
            break

    # ---------------- 5. 结束 ----------------
    if not state["quit"]:
        k, rt = wait_key(["space", "escape"], [full("8_end.png")], fake_key="space")
        log(phase="exp_end", event="exp_end", resp=k or "", respKey=k or "")
    return finish(win, sink, fname)


def finish(win, sink, fname):
    sink.close()
    print("\n数据已保存：%s" % fname)
    try:
        win.close()
    except Exception:
        pass
    try:
        from psychopy import core
        core.quit()
    except Exception:
        pass


def main():
    global AUTOTEST, SCALE
    ap = argparse.ArgumentParser()
    ap.add_argument("--participant", default=None)
    ap.add_argument("--session", default="1")
    ap.add_argument("--list", dest="list_no", default=None)
    ap.add_argument("--windowed", action="store_true")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--autotest", action="store_true")
    a = ap.parse_args()

    participant, session = a.participant, a.session
    if (a.autotest or a.dry_run) and not participant:
        participant, session, a.list_no = "99", "1", ""
    if not participant:
        from psychopy import gui
        info = {"participant": "", "session": "001", "listNo": "", "fullscreen": "yes"}
        dlg = gui.DlgFromDict(
            dictionary=info,
            title="Intonation Judgment - 语调判断任务",
            order=["participant", "session", "listNo", "fullscreen"],
            tip={"participant": "被试编号（含数字即可）",
                 "listNo": "留空 = 按编号自动分配版本与键位系统；调试可填 1-4",
                 "fullscreen": "yes / no"},
        )
        if not dlg.OK:
            return
        res = getattr(dlg, "data", None) or info
        participant = str(res.get("participant", "")).strip()
        session = str(res.get("session", "001")).strip() or "001"
        if str(res.get("listNo", "")).strip():
            a.list_no = str(res.get("listNo", "")).strip()
        if str(res.get("fullscreen", "yes")).strip().lower() in ("no", "n", "0", "false", "否"):
            a.windowed = True
        if not participant:
            try:
                participant = input("被试编号（对话框没生效，请在此输入）：").strip()
            except Exception:
                participant = ""

    participant = str(participant).strip()
    if not participant:
        print("未提供被试编号，退出。")
        return
    group = assign_group(participant, a.list_no)

    if a.dry_run:
        ok = dry_run(participant, group)
        sys.exit(0 if ok else 1)

    if a.autotest:
        AUTOTEST = True
        SCALE = 0.05
        a.windowed = True
    run(participant, session, group, windowed=a.windowed)


if __name__ == "__main__":
    main()
