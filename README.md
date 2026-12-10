# 语调判断任务（IF2_2026） 

**本地（推荐用 PsychoPy 自带 Python）**

```
"D:\PsychoPy\python.exe" intonation_judgment.py     # 会弹窗问 被试编号/场次/版本/全屏
run_experiment.bat                                  # 双击等效写法
```

命令行参数：`--participant 101`、`--session 1`、`--list 3`（强制版本，调试用）、`--windowed`、`--dry-run`（只打印计划）、`--autotest`（0.05 倍时长 + 自动按键自检）。

**Pavlovia 线上**

用 PsychoPy Builder 打开 `intonation_judgment.psyexp` → 登录 → Sync 到 Pavlovia → 状态改 PILOTING 点 Pilot 拿临时链接 → 改 RUNNING 拿长期链接。

链接写法（编号里必须含数字，程序靠它定版本与键位）：

```
https://run.pavlovia.org/<用户名>/intonation_judgment/html/?participant=101
```

资源约 **80 MB**（512 个正式 wav + 56 个练习 wav + 图片），已全部写进 Builder 的 Resources 列表，Sync 时要等上传完成。

## 二、被试分配（版本 × 键位系统）

- 版本：`Ver = (ID-1) % 8 // 2 + 1`（ID 1–2→版本1，3–4→版本2，5–6→版本3，7–8→版本4，之后循环；ID 超过 32 继续按 `(ID-1)%32` 查 `assignment.csv`）
- 键位系统：奇数号被试 = **A**，偶数号 = **B**
- 每个「版本×系统」组合恰好 4 人，与原 `ListBalance` 表一致
- 本地脚本也可用 `--list 1~4` 临时强制版本（只影响取哪一份 512 试次表，键位仍按编号奇偶）

键位（屏幕符号位置恒为 **左=1、右=2**）：

| 系统 | 指导语 | 反应屏 | 1 键 | 2 键 |
|---|---|---|---|---|
| A（奇数） | `1_SQ.png`（。=1，？=2） | `3_SQ.png`（。左 ？右） | 陈述句 | 疑问句 |
| B（偶数） | `2_QS.png`（？=1，。=2） | `4_QS.png`（？左 。右） | 疑问句 | 陈述句 |

小键盘 `num_1` / `num_2` 也接受（主键盘数字键与原程序一致，优先用主键盘）。

## 三、流程与每试次时间线

指导语（按系统选图，Enter/Space 继续）→ 练习 8 试次（随机顺序、每题前有哔声、**不给正误反馈**）
→ 练习结束屏 `5_Pra_end.png`（1=进入正式，2=重新练习，最多 3 轮）→ 正式提示 `6_Exp.png`（空格）
→ 512 试次 = 8 小段×64，每 2 小段（=1 部分，共 4 部分）后 `7_break.png` 休息（空格继续）→ `8_end.png`

单试次（与 E-Prime 运行日志 `IF2_2026-999-1.txt` 反推值一致）：

1. 哔声 0.1 s（`Beep.wav`）
2. 音频（`StiDuration/1000` 秒）
3. 空白 1.000 s
4. 注视点「+」0.500 s
5. 反应屏（`3_SQ.png` 或 `4_QS.png`）最长 2.000 s，按键即结束
6. 空白 0.400 s（ITI）

练习与正式都不显示正误反馈（试次时长一致，练习 8 题共约 34 s）。

## 四、数据

本地：`data\intjudge_<被试>_ver<版本>_<A或B>_<时间戳>.csv`，一行 = 一次呈现，UTF-8-SIG（Excel 直接打开）。

字段沿用 E-Prime 口径：`Ver, Sys, listNo, listName, phase, event, part, blockcount, trialcount, trialinblock, stimuNO, Group, VTone, OTone, Focus, Inton, Wav, StiDuration, Answer, AnsKey, CorrectKey, CorrectKey_B, RespImg, Subj, Verb, Obj, Sentence` + `resp, respKey, acc, rt`（毫秒）+ 各阶段绝对时刻（`t_audio_onset` 到 `t_trial_end`）、`audioDur`、`feedback`、`frameRate`、`winSize`。

线上：Pavlovia 自动把 loop 变量与 `thisExp.addData` 的字段写进结果 CSV，另有 `Sys`、`Ver`、`ansKey`。

自检结果（`--autotest`，被试 100 → 版本2 / 系统 B，反应屏 4_QS.png）：527 行 = 1 指导语 + 8 练习 + 1 练习结束 + 1 正式提示 + 512 正式 + 3 休息 + 1 结束；Trialcount 1–512 连续、8 小段各 64；512 条 Wav 无重复；S/Q 各 256；VTone×OTone 16 组合；acc 全 1、无负 RT。

## 五、与原程序的差异与需要你确认的地方

1. **图片命名与 `ListBalance` 表不一致**：表里 `RespImg=1_SQ.png`、`Instruction=instruction_inton_A.png`（后者文件根本不存在）。按图像实际内容取：`1_SQ.png`/`2_QS.png` 是整屏指导语，`3_SQ.png`/`4_QS.png` 是反应屏。如果你记忆中反应屏该用 `1_SQ.png`，告诉我改一行即可。
2. **练习结束屏**用现行的 `5_Pra_end.png`（1 继续 / 2 重做），不是旧版 `5.png`（F/J）。
3. **每试次都有哔声**：沿用声调实验的口径（原日志里没有独立的 Beep 记录，属于按你的要求补的）。如果语调实验原程序不想要哔声，把 `beep_e` / `beep_p` 从流程里去掉即可。
4. 正式部分固定 **8 小段 / 4 部分**（每 128 试次一次休息），与 `6_Exp.png` 文案一致。
5. **练习阶段不显示任何反馈**（按你的要求去掉；原程序那版有「正确/错误」，现已移除，练习与正式节奏一致）。
6. `Answer` 列原表是 E-Prime 占位符 `[ansc]/[ansq]`，条件文件里已换成字面 `ansc/ansq`（PsychoPy 读取以 `[` 开头的格子会当代码解析而报错）；实际答案键由 `AnsA/AnsB` 按系统换算。

## 六、文件清单

- `intonation_judgment.py` — 本地主程序（约 520 行）
- `intonation_judgment.psyexp` — Builder/Pavlovia 工程（14+ 个 routine，4 个版本 loop 用 `nReps=nrep[i]`）
- `run_experiment.bat` — 双击运行（检查 `D:\PsychoPy\python.exe`）
- `resources\` — `list1.csv` 到 `list4.csv`（各 512）、`practice_trials.csv`（8）、`assignment.csv`（32）、`audio\IF`（512 wav）、`audio\IFP`（56 wav）、`1_SQ` `2_QS` `3_SQ` `4_QS` `5_Pra_end` `6_Exp` `7_break` `8_end` 六张以上图片、`Beep.wav`
- `data\` — 运行结果（含一份 autotest 自检 CSV，可删）

