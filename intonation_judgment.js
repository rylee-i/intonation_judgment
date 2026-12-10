/**************************** 
 * Intonation_Judgment *
 ****************************/

import { core, data, sound, util, visual, hardware } from './lib/psychojs-2026.2.4.js';
const { PsychoJS } = core;
const { TrialHandler, MultiStairHandler } = data;
const { Scheduler } = util;
//some handy aliases as in the psychopy scripts;
const { abs, sin, cos, PI: pi, sqrt } = Math;
const { round } = util;


// store info about the experiment session:
let expName = 'intonation_judgment';  // from the Builder filename that created this script
let expInfo = {
    'participant': '101',
    'session': '001',
    'listNo': '',
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
var fbText, breakText, myVer, mySys, respImg, instructionImg, pracDone, nrep, resp, respKey, ansKey, acc, showBreak, k, MAP;
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color([1,1,1]),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(introRoutineBegin());
flowScheduler.add(introRoutineEachFrame());
flowScheduler.add(introRoutineEnd());
const pracLoopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(pracLoopLoopBegin(pracLoopLoopScheduler));
flowScheduler.add(pracLoopLoopScheduler);
flowScheduler.add(pracLoopLoopEnd);




flowScheduler.add(exp_introRoutineBegin());
flowScheduler.add(exp_introRoutineEachFrame());
flowScheduler.add(exp_introRoutineEnd());
const expLoop1LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(expLoop1LoopBegin(expLoop1LoopScheduler));
flowScheduler.add(expLoop1LoopScheduler);
flowScheduler.add(expLoop1LoopEnd);





const expLoop2LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(expLoop2LoopBegin(expLoop2LoopScheduler));
flowScheduler.add(expLoop2LoopScheduler);
flowScheduler.add(expLoop2LoopEnd);





const expLoop3LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(expLoop3LoopBegin(expLoop3LoopScheduler));
flowScheduler.add(expLoop3LoopScheduler);
flowScheduler.add(expLoop3LoopEnd);





const expLoop4LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(expLoop4LoopBegin(expLoop4LoopScheduler));
flowScheduler.add(expLoop4LoopScheduler);
flowScheduler.add(expLoop4LoopEnd);





flowScheduler.add(end_screenRoutineBegin());
flowScheduler.add(end_screenRoutineEachFrame());
flowScheduler.add(end_screenRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'resources/practice_trials.csv', 'path': 'resources/practice_trials.csv'},
    {'name': 'resources/audio/IFP/003_IFP_S1_T3T1_MS.wav', 'path': 'resources/audio/IFP/003_IFP_S1_T3T1_MS.wav'},
    {'name': 'resources/audio/IFP/037_IFP_S5_T3T1_WQ.wav', 'path': 'resources/audio/IFP/037_IFP_S5_T3T1_WQ.wav'},
    {'name': 'resources/audio/IFP/010_IFP_S2_T2T2_IS.wav', 'path': 'resources/audio/IFP/010_IFP_S2_T2T2_IS.wav'},
    {'name': 'resources/audio/IFP/054_IFP_S7_T1T3_IQ.wav', 'path': 'resources/audio/IFP/054_IFP_S7_T1T3_IQ.wav'},
    {'name': 'resources/audio/IFP/028_IFP_S4_T1T2_FS.wav', 'path': 'resources/audio/IFP/028_IFP_S4_T1T2_FS.wav'},
    {'name': 'resources/audio/IFP/024_IFP_S3_T1T2_FQ.wav', 'path': 'resources/audio/IFP/024_IFP_S3_T1T2_FQ.wav'},
    {'name': 'resources/audio/IFP/041_IFP_S6_T1T4_WS.wav', 'path': 'resources/audio/IFP/041_IFP_S6_T1T4_WS.wav'},
    {'name': 'resources/audio/IFP/063_IFP_S8_T4T1_MQ.wav', 'path': 'resources/audio/IFP/063_IFP_S8_T4T1_MQ.wav'},
    {'name': 'resources/list1.csv', 'path': 'resources/list1.csv'},
    {'name': 'resources/audio/IF/068_IF_A_T3T1_FS.wav', 'path': 'resources/audio/IF/068_IF_A_T3T1_FS.wav'},
    {'name': 'resources/audio/IF/331_IF_C_T3T2_MS.wav', 'path': 'resources/audio/IF/331_IF_C_T3T2_MS.wav'},
    {'name': 'resources/audio/IF/272_IF_C_T1T2_FQ.wav', 'path': 'resources/audio/IF/272_IF_C_T1T2_FQ.wav'},
    {'name': 'resources/audio/IF/128_IF_A_T4T4_FQ.wav', 'path': 'resources/audio/IF/128_IF_A_T4T4_FQ.wav'},
    {'name': 'resources/audio/IF/292_IF_C_T2T1_FS.wav', 'path': 'resources/audio/IF/292_IF_C_T2T1_FS.wav'},
    {'name': 'resources/audio/IF/119_IF_A_T4T3_MQ.wav', 'path': 'resources/audio/IF/119_IF_A_T4T3_MQ.wav'},
    {'name': 'resources/audio/IF/103_IF_A_T4T1_MQ.wav', 'path': 'resources/audio/IF/103_IF_A_T4T1_MQ.wav'},
    {'name': 'resources/audio/IF/476_IF_D_T3T4_FS.wav', 'path': 'resources/audio/IF/476_IF_D_T3T4_FS.wav'},
    {'name': 'resources/audio/IF/191_IF_B_T2T4_MQ.wav', 'path': 'resources/audio/IF/191_IF_B_T2T4_MQ.wav'},
    {'name': 'resources/audio/IF/386_IF_D_T1T1_IS.wav', 'path': 'resources/audio/IF/386_IF_D_T1T1_IS.wav'},
    {'name': 'resources/audio/IF/328_IF_C_T3T1_FQ.wav', 'path': 'resources/audio/IF/328_IF_C_T3T1_FQ.wav'},
    {'name': 'resources/audio/IF/393_IF_D_T1T2_WS.wav', 'path': 'resources/audio/IF/393_IF_D_T1T2_WS.wav'},
    {'name': 'resources/audio/IF/361_IF_C_T4T2_WS.wav', 'path': 'resources/audio/IF/361_IF_C_T4T2_WS.wav'},
    {'name': 'resources/audio/IF/222_IF_B_T3T4_IQ.wav', 'path': 'resources/audio/IF/222_IF_B_T3T4_IQ.wav'},
    {'name': 'resources/audio/IF/032_IF_A_T1T4_FQ.wav', 'path': 'resources/audio/IF/032_IF_A_T1T4_FQ.wav'},
    {'name': 'resources/audio/IF/110_IF_A_T4T2_IQ.wav', 'path': 'resources/audio/IF/110_IF_A_T4T2_IQ.wav'},
    {'name': 'resources/audio/IF/337_IF_C_T3T3_WS.wav', 'path': 'resources/audio/IF/337_IF_C_T3T3_WS.wav'},
    {'name': 'resources/audio/IF/496_IF_D_T4T2_FQ.wav', 'path': 'resources/audio/IF/496_IF_D_T4T2_FQ.wav'},
    {'name': 'resources/audio/IF/091_IF_A_T3T4_MS.wav', 'path': 'resources/audio/IF/091_IF_A_T3T4_MS.wav'},
    {'name': 'resources/audio/IF/200_IF_B_T3T1_FQ.wav', 'path': 'resources/audio/IF/200_IF_B_T3T1_FQ.wav'},
    {'name': 'resources/audio/IF/077_IF_A_T3T2_WQ.wav', 'path': 'resources/audio/IF/077_IF_A_T3T2_WQ.wav'},
    {'name': 'resources/audio/IF/171_IF_B_T2T2_MS.wav', 'path': 'resources/audio/IF/171_IF_B_T2T2_MS.wav'},
    {'name': 'resources/audio/IF/097_IF_A_T4T1_WS.wav', 'path': 'resources/audio/IF/097_IF_A_T4T1_WS.wav'},
    {'name': 'resources/audio/IF/439_IF_D_T2T3_MQ.wav', 'path': 'resources/audio/IF/439_IF_D_T2T3_MQ.wav'},
    {'name': 'resources/audio/IF/505_IF_D_T4T4_WS.wav', 'path': 'resources/audio/IF/505_IF_D_T4T4_WS.wav'},
    {'name': 'resources/audio/IF/273_IF_C_T1T3_WS.wav', 'path': 'resources/audio/IF/273_IF_C_T1T3_WS.wav'},
    {'name': 'resources/audio/IF/422_IF_D_T2T1_IQ.wav', 'path': 'resources/audio/IF/422_IF_D_T2T1_IQ.wav'},
    {'name': 'resources/audio/IF/287_IF_C_T1T4_MQ.wav', 'path': 'resources/audio/IF/287_IF_C_T1T4_MQ.wav'},
    {'name': 'resources/audio/IF/324_IF_C_T3T1_FS.wav', 'path': 'resources/audio/IF/324_IF_C_T3T1_FS.wav'},
    {'name': 'resources/audio/IF/167_IF_B_T2T1_MQ.wav', 'path': 'resources/audio/IF/167_IF_B_T2T1_MQ.wav'},
    {'name': 'resources/audio/IF/506_IF_D_T4T4_IS.wav', 'path': 'resources/audio/IF/506_IF_D_T4T4_IS.wav'},
    {'name': 'resources/audio/IF/419_IF_D_T2T1_MS.wav', 'path': 'resources/audio/IF/419_IF_D_T2T1_MS.wav'},
    {'name': 'resources/audio/IF/366_IF_C_T4T2_IQ.wav', 'path': 'resources/audio/IF/366_IF_C_T4T2_IQ.wav'},
    {'name': 'resources/audio/IF/350_IF_C_T3T4_IQ.wav', 'path': 'resources/audio/IF/350_IF_C_T3T4_IQ.wav'},
    {'name': 'resources/audio/IF/396_IF_D_T1T2_FS.wav', 'path': 'resources/audio/IF/396_IF_D_T1T2_FS.wav'},
    {'name': 'resources/audio/IF/190_IF_B_T2T4_IQ.wav', 'path': 'resources/audio/IF/190_IF_B_T2T4_IQ.wav'},
    {'name': 'resources/audio/IF/458_IF_D_T3T2_IS.wav', 'path': 'resources/audio/IF/458_IF_D_T3T2_IS.wav'},
    {'name': 'resources/audio/IF/483_IF_D_T4T1_MS.wav', 'path': 'resources/audio/IF/483_IF_D_T4T1_MS.wav'},
    {'name': 'resources/audio/IF/388_IF_D_T1T1_FS.wav', 'path': 'resources/audio/IF/388_IF_D_T1T1_FS.wav'},
    {'name': 'resources/audio/IF/080_IF_A_T3T2_FQ.wav', 'path': 'resources/audio/IF/080_IF_A_T3T2_FQ.wav'},
    {'name': 'resources/audio/IF/007_IF_A_T1T1_MQ.wav', 'path': 'resources/audio/IF/007_IF_A_T1T1_MQ.wav'},
    {'name': 'resources/audio/IF/203_IF_B_T3T2_MS.wav', 'path': 'resources/audio/IF/203_IF_B_T3T2_MS.wav'},
    {'name': 'resources/audio/IF/242_IF_B_T4T3_IS.wav', 'path': 'resources/audio/IF/242_IF_B_T4T3_IS.wav'},
    {'name': 'resources/audio/IF/363_IF_C_T4T2_MS.wav', 'path': 'resources/audio/IF/363_IF_C_T4T2_MS.wav'},
    {'name': 'resources/audio/IF/136_IF_B_T1T1_FQ.wav', 'path': 'resources/audio/IF/136_IF_B_T1T1_FQ.wav'},
    {'name': 'resources/audio/IF/262_IF_C_T1T1_IQ.wav', 'path': 'resources/audio/IF/262_IF_C_T1T1_IQ.wav'},
    {'name': 'resources/audio/IF/117_IF_A_T4T3_WQ.wav', 'path': 'resources/audio/IF/117_IF_A_T4T3_WQ.wav'},
    {'name': 'resources/audio/IF/404_IF_D_T1T3_FS.wav', 'path': 'resources/audio/IF/404_IF_D_T1T3_FS.wav'},
    {'name': 'resources/audio/IF/176_IF_B_T2T2_FQ.wav', 'path': 'resources/audio/IF/176_IF_B_T2T2_FQ.wav'},
    {'name': 'resources/audio/IF/168_IF_B_T2T1_FQ.wav', 'path': 'resources/audio/IF/168_IF_B_T2T1_FQ.wav'},
    {'name': 'resources/audio/IF/130_IF_B_T1T1_IS.wav', 'path': 'resources/audio/IF/130_IF_B_T1T1_IS.wav'},
    {'name': 'resources/audio/IF/025_IF_A_T1T4_WS.wav', 'path': 'resources/audio/IF/025_IF_A_T1T4_WS.wav'},
    {'name': 'resources/audio/IF/426_IF_D_T2T2_IS.wav', 'path': 'resources/audio/IF/426_IF_D_T2T2_IS.wav'},
    {'name': 'resources/audio/IF/454_IF_D_T3T1_IQ.wav', 'path': 'resources/audio/IF/454_IF_D_T3T1_IQ.wav'},
    {'name': 'resources/audio/IF/314_IF_C_T2T4_IS.wav', 'path': 'resources/audio/IF/314_IF_C_T2T4_IS.wav'},
    {'name': 'resources/audio/IF/074_IF_A_T3T2_IS.wav', 'path': 'resources/audio/IF/074_IF_A_T3T2_IS.wav'},
    {'name': 'resources/audio/IF/166_IF_B_T2T1_IQ.wav', 'path': 'resources/audio/IF/166_IF_B_T2T1_IQ.wav'},
    {'name': 'resources/audio/IF/351_IF_C_T3T4_MQ.wav', 'path': 'resources/audio/IF/351_IF_C_T3T4_MQ.wav'},
    {'name': 'resources/audio/IF/477_IF_D_T3T4_WQ.wav', 'path': 'resources/audio/IF/477_IF_D_T3T4_WQ.wav'},
    {'name': 'resources/audio/IF/403_IF_D_T1T3_MS.wav', 'path': 'resources/audio/IF/403_IF_D_T1T3_MS.wav'},
    {'name': 'resources/audio/IF/418_IF_D_T2T1_IS.wav', 'path': 'resources/audio/IF/418_IF_D_T2T1_IS.wav'},
    {'name': 'resources/audio/IF/435_IF_D_T2T3_MS.wav', 'path': 'resources/audio/IF/435_IF_D_T2T3_MS.wav'},
    {'name': 'resources/audio/IF/295_IF_C_T2T1_MQ.wav', 'path': 'resources/audio/IF/295_IF_C_T2T1_MQ.wav'},
    {'name': 'resources/audio/IF/310_IF_C_T2T3_IQ.wav', 'path': 'resources/audio/IF/310_IF_C_T2T3_IQ.wav'},
    {'name': 'resources/audio/IF/098_IF_A_T4T1_IS.wav', 'path': 'resources/audio/IF/098_IF_A_T4T1_IS.wav'},
    {'name': 'resources/audio/IF/165_IF_B_T2T1_WQ.wav', 'path': 'resources/audio/IF/165_IF_B_T2T1_WQ.wav'},
    {'name': 'resources/audio/IF/423_IF_D_T2T1_MQ.wav', 'path': 'resources/audio/IF/423_IF_D_T2T1_MQ.wav'},
    {'name': 'resources/audio/IF/113_IF_A_T4T3_WS.wav', 'path': 'resources/audio/IF/113_IF_A_T4T3_WS.wav'},
    {'name': 'resources/audio/IF/293_IF_C_T2T1_WQ.wav', 'path': 'resources/audio/IF/293_IF_C_T2T1_WQ.wav'},
    {'name': 'resources/audio/IF/323_IF_C_T3T1_MS.wav', 'path': 'resources/audio/IF/323_IF_C_T3T1_MS.wav'},
    {'name': 'resources/audio/IF/434_IF_D_T2T3_IS.wav', 'path': 'resources/audio/IF/434_IF_D_T2T3_IS.wav'},
    {'name': 'resources/audio/IF/005_IF_A_T1T1_WQ.wav', 'path': 'resources/audio/IF/005_IF_A_T1T1_WQ.wav'},
    {'name': 'resources/audio/IF/415_IF_D_T1T4_MQ.wav', 'path': 'resources/audio/IF/415_IF_D_T1T4_MQ.wav'},
    {'name': 'resources/audio/IF/377_IF_C_T4T4_WS.wav', 'path': 'resources/audio/IF/377_IF_C_T4T4_WS.wav'},
    {'name': 'resources/audio/IF/397_IF_D_T1T2_WQ.wav', 'path': 'resources/audio/IF/397_IF_D_T1T2_WQ.wav'},
    {'name': 'resources/audio/IF/311_IF_C_T2T3_MQ.wav', 'path': 'resources/audio/IF/311_IF_C_T2T3_MQ.wav'},
    {'name': 'resources/audio/IF/207_IF_B_T3T2_MQ.wav', 'path': 'resources/audio/IF/207_IF_B_T3T2_MQ.wav'},
    {'name': 'resources/audio/IF/217_IF_B_T3T4_WS.wav', 'path': 'resources/audio/IF/217_IF_B_T3T4_WS.wav'},
    {'name': 'resources/audio/IF/268_IF_C_T1T2_FS.wav', 'path': 'resources/audio/IF/268_IF_C_T1T2_FS.wav'},
    {'name': 'resources/audio/IF/354_IF_C_T4T1_IS.wav', 'path': 'resources/audio/IF/354_IF_C_T4T1_IS.wav'},
    {'name': 'resources/audio/IF/151_IF_B_T1T3_MQ.wav', 'path': 'resources/audio/IF/151_IF_B_T1T3_MQ.wav'},
    {'name': 'resources/audio/IF/177_IF_B_T2T3_WS.wav', 'path': 'resources/audio/IF/177_IF_B_T2T3_WS.wav'},
    {'name': 'resources/audio/IF/064_IF_A_T2T4_FQ.wav', 'path': 'resources/audio/IF/064_IF_A_T2T4_FQ.wav'},
    {'name': 'resources/audio/IF/482_IF_D_T4T1_IS.wav', 'path': 'resources/audio/IF/482_IF_D_T4T1_IS.wav'},
    {'name': 'resources/audio/IF/318_IF_C_T2T4_IQ.wav', 'path': 'resources/audio/IF/318_IF_C_T2T4_IQ.wav'},
    {'name': 'resources/audio/IF/300_IF_C_T2T2_FS.wav', 'path': 'resources/audio/IF/300_IF_C_T2T2_FS.wav'},
    {'name': 'resources/audio/IF/014_IF_A_T1T2_IQ.wav', 'path': 'resources/audio/IF/014_IF_A_T1T2_IQ.wav'},
    {'name': 'resources/audio/IF/237_IF_B_T4T2_WQ.wav', 'path': 'resources/audio/IF/237_IF_B_T4T2_WQ.wav'},
    {'name': 'resources/audio/IF/060_IF_A_T2T4_FS.wav', 'path': 'resources/audio/IF/060_IF_A_T2T4_FS.wav'},
    {'name': 'resources/audio/IF/017_IF_A_T1T3_WS.wav', 'path': 'resources/audio/IF/017_IF_A_T1T3_WS.wav'},
    {'name': 'resources/audio/IF/280_IF_C_T1T3_FQ.wav', 'path': 'resources/audio/IF/280_IF_C_T1T3_FQ.wav'},
    {'name': 'resources/audio/IF/047_IF_A_T2T2_MQ.wav', 'path': 'resources/audio/IF/047_IF_A_T2T2_MQ.wav'},
    {'name': 'resources/audio/IF/336_IF_C_T3T2_FQ.wav', 'path': 'resources/audio/IF/336_IF_C_T3T2_FQ.wav'},
    {'name': 'resources/audio/IF/012_IF_A_T1T2_FS.wav', 'path': 'resources/audio/IF/012_IF_A_T1T2_FS.wav'},
    {'name': 'resources/audio/IF/112_IF_A_T4T2_FQ.wav', 'path': 'resources/audio/IF/112_IF_A_T4T2_FQ.wav'},
    {'name': 'resources/audio/IF/285_IF_C_T1T4_WQ.wav', 'path': 'resources/audio/IF/285_IF_C_T1T4_WQ.wav'},
    {'name': 'resources/audio/IF/114_IF_A_T4T3_IS.wav', 'path': 'resources/audio/IF/114_IF_A_T4T3_IS.wav'},
    {'name': 'resources/audio/IF/026_IF_A_T1T4_IS.wav', 'path': 'resources/audio/IF/026_IF_A_T1T4_IS.wav'},
    {'name': 'resources/audio/IF/266_IF_C_T1T2_IS.wav', 'path': 'resources/audio/IF/266_IF_C_T1T2_IS.wav'},
    {'name': 'resources/audio/IF/375_IF_C_T4T3_MQ.wav', 'path': 'resources/audio/IF/375_IF_C_T4T3_MQ.wav'},
    {'name': 'resources/audio/IF/356_IF_C_T4T1_FS.wav', 'path': 'resources/audio/IF/356_IF_C_T4T1_FS.wav'},
    {'name': 'resources/audio/IF/298_IF_C_T2T2_IS.wav', 'path': 'resources/audio/IF/298_IF_C_T2T2_IS.wav'},
    {'name': 'resources/audio/IF/152_IF_B_T1T3_FQ.wav', 'path': 'resources/audio/IF/152_IF_B_T1T3_FQ.wav'},
    {'name': 'resources/audio/IF/105_IF_A_T4T2_WS.wav', 'path': 'resources/audio/IF/105_IF_A_T4T2_WS.wav'},
    {'name': 'resources/audio/IF/088_IF_A_T3T3_FQ.wav', 'path': 'resources/audio/IF/088_IF_A_T3T3_FQ.wav'},
    {'name': 'resources/audio/IF/226_IF_B_T4T1_IS.wav', 'path': 'resources/audio/IF/226_IF_B_T4T1_IS.wav'},
    {'name': 'resources/audio/IF/432_IF_D_T2T2_FQ.wav', 'path': 'resources/audio/IF/432_IF_D_T2T2_FQ.wav'},
    {'name': 'resources/audio/IF/145_IF_B_T1T3_WS.wav', 'path': 'resources/audio/IF/145_IF_B_T1T3_WS.wav'},
    {'name': 'resources/audio/IF/233_IF_B_T4T2_WS.wav', 'path': 'resources/audio/IF/233_IF_B_T4T2_WS.wav'},
    {'name': 'resources/audio/IF/463_IF_D_T3T2_MQ.wav', 'path': 'resources/audio/IF/463_IF_D_T3T2_MQ.wav'},
    {'name': 'resources/audio/IF/511_IF_D_T4T4_MQ.wav', 'path': 'resources/audio/IF/511_IF_D_T4T4_MQ.wav'},
    {'name': 'resources/audio/IF/244_IF_B_T4T3_FS.wav', 'path': 'resources/audio/IF/244_IF_B_T4T3_FS.wav'},
    {'name': 'resources/audio/IF/175_IF_B_T2T2_MQ.wav', 'path': 'resources/audio/IF/175_IF_B_T2T2_MQ.wav'},
    {'name': 'resources/audio/IF/497_IF_D_T4T3_WS.wav', 'path': 'resources/audio/IF/497_IF_D_T4T3_WS.wav'},
    {'name': 'resources/audio/IF/341_IF_C_T3T3_WQ.wav', 'path': 'resources/audio/IF/341_IF_C_T3T3_WQ.wav'},
    {'name': 'resources/audio/IF/034_IF_A_T2T1_IS.wav', 'path': 'resources/audio/IF/034_IF_A_T2T1_IS.wav'},
    {'name': 'resources/audio/IF/212_IF_B_T3T3_FS.wav', 'path': 'resources/audio/IF/212_IF_B_T3T3_FS.wav'},
    {'name': 'resources/audio/IF/144_IF_B_T1T2_FQ.wav', 'path': 'resources/audio/IF/144_IF_B_T1T2_FQ.wav'},
    {'name': 'resources/audio/IF/372_IF_C_T4T3_FS.wav', 'path': 'resources/audio/IF/372_IF_C_T4T3_FS.wav'},
    {'name': 'resources/audio/IF/499_IF_D_T4T3_MS.wav', 'path': 'resources/audio/IF/499_IF_D_T4T3_MS.wav'},
    {'name': 'resources/audio/IF/095_IF_A_T3T4_MQ.wav', 'path': 'resources/audio/IF/095_IF_A_T3T4_MQ.wav'},
    {'name': 'resources/audio/IF/004_IF_A_T1T1_FS.wav', 'path': 'resources/audio/IF/004_IF_A_T1T1_FS.wav'},
    {'name': 'resources/audio/IF/440_IF_D_T2T3_FQ.wav', 'path': 'resources/audio/IF/440_IF_D_T2T3_FQ.wav'},
    {'name': 'resources/audio/IF/057_IF_A_T2T4_WS.wav', 'path': 'resources/audio/IF/057_IF_A_T2T4_WS.wav'},
    {'name': 'resources/audio/IF/307_IF_C_T2T3_MS.wav', 'path': 'resources/audio/IF/307_IF_C_T2T3_MS.wav'},
    {'name': 'resources/audio/IF/069_IF_A_T3T1_WQ.wav', 'path': 'resources/audio/IF/069_IF_A_T3T1_WQ.wav'},
    {'name': 'resources/audio/IF/349_IF_C_T3T4_WQ.wav', 'path': 'resources/audio/IF/349_IF_C_T3T4_WQ.wav'},
    {'name': 'resources/audio/IF/303_IF_C_T2T2_MQ.wav', 'path': 'resources/audio/IF/303_IF_C_T2T2_MQ.wav'},
    {'name': 'resources/audio/IF/019_IF_A_T1T3_MS.wav', 'path': 'resources/audio/IF/019_IF_A_T1T3_MS.wav'},
    {'name': 'resources/audio/IF/201_IF_B_T3T2_WS.wav', 'path': 'resources/audio/IF/201_IF_B_T3T2_WS.wav'},
    {'name': 'resources/audio/IF/352_IF_C_T3T4_FQ.wav', 'path': 'resources/audio/IF/352_IF_C_T3T4_FQ.wav'},
    {'name': 'resources/audio/IF/260_IF_C_T1T1_FS.wav', 'path': 'resources/audio/IF/260_IF_C_T1T1_FS.wav'},
    {'name': 'resources/audio/IF/407_IF_D_T1T3_MQ.wav', 'path': 'resources/audio/IF/407_IF_D_T1T3_MQ.wav'},
    {'name': 'resources/audio/IF/451_IF_D_T3T1_MS.wav', 'path': 'resources/audio/IF/451_IF_D_T3T1_MS.wav'},
    {'name': 'resources/audio/IF/362_IF_C_T4T2_IS.wav', 'path': 'resources/audio/IF/362_IF_C_T4T2_IS.wav'},
    {'name': 'resources/audio/IF/008_IF_A_T1T1_FQ.wav', 'path': 'resources/audio/IF/008_IF_A_T1T1_FQ.wav'},
    {'name': 'resources/audio/IF/373_IF_C_T4T3_WQ.wav', 'path': 'resources/audio/IF/373_IF_C_T4T3_WQ.wav'},
    {'name': 'resources/audio/IF/508_IF_D_T4T4_FS.wav', 'path': 'resources/audio/IF/508_IF_D_T4T4_FS.wav'},
    {'name': 'resources/audio/IF/485_IF_D_T4T1_WQ.wav', 'path': 'resources/audio/IF/485_IF_D_T4T1_WQ.wav'},
    {'name': 'resources/audio/IF/067_IF_A_T3T1_MS.wav', 'path': 'resources/audio/IF/067_IF_A_T3T1_MS.wav'},
    {'name': 'resources/audio/IF/156_IF_B_T1T4_FS.wav', 'path': 'resources/audio/IF/156_IF_B_T1T4_FS.wav'},
    {'name': 'resources/audio/IF/153_IF_B_T1T4_WS.wav', 'path': 'resources/audio/IF/153_IF_B_T1T4_WS.wav'},
    {'name': 'resources/audio/IF/223_IF_B_T3T4_MQ.wav', 'path': 'resources/audio/IF/223_IF_B_T3T4_MQ.wav'},
    {'name': 'resources/audio/IF/275_IF_C_T1T3_MS.wav', 'path': 'resources/audio/IF/275_IF_C_T1T3_MS.wav'},
    {'name': 'resources/audio/IF/334_IF_C_T3T2_IQ.wav', 'path': 'resources/audio/IF/334_IF_C_T3T2_IQ.wav'},
    {'name': 'resources/audio/IF/436_IF_D_T2T3_FS.wav', 'path': 'resources/audio/IF/436_IF_D_T2T3_FS.wav'},
    {'name': 'resources/audio/IF/512_IF_D_T4T4_FQ.wav', 'path': 'resources/audio/IF/512_IF_D_T4T4_FQ.wav'},
    {'name': 'resources/audio/IF/087_IF_A_T3T3_MQ.wav', 'path': 'resources/audio/IF/087_IF_A_T3T3_MQ.wav'},
    {'name': 'resources/audio/IF/395_IF_D_T1T2_MS.wav', 'path': 'resources/audio/IF/395_IF_D_T1T2_MS.wav'},
    {'name': 'resources/audio/IF/125_IF_A_T4T4_WQ.wav', 'path': 'resources/audio/IF/125_IF_A_T4T4_WQ.wav'},
    {'name': 'resources/audio/IF/498_IF_D_T4T3_IS.wav', 'path': 'resources/audio/IF/498_IF_D_T4T3_IS.wav'},
    {'name': 'resources/audio/IF/184_IF_B_T2T3_FQ.wav', 'path': 'resources/audio/IF/184_IF_B_T2T3_FQ.wav'},
    {'name': 'resources/audio/IF/342_IF_C_T3T3_IQ.wav', 'path': 'resources/audio/IF/342_IF_C_T3T3_IQ.wav'},
    {'name': 'resources/audio/IF/192_IF_B_T2T4_FQ.wav', 'path': 'resources/audio/IF/192_IF_B_T2T4_FQ.wav'},
    {'name': 'resources/audio/IF/058_IF_A_T2T4_IS.wav', 'path': 'resources/audio/IF/058_IF_A_T2T4_IS.wav'},
    {'name': 'resources/audio/IF/329_IF_C_T3T2_WS.wav', 'path': 'resources/audio/IF/329_IF_C_T3T2_WS.wav'},
    {'name': 'resources/audio/IF/357_IF_C_T4T1_WQ.wav', 'path': 'resources/audio/IF/357_IF_C_T4T1_WQ.wav'},
    {'name': 'resources/audio/IF/085_IF_A_T3T3_WQ.wav', 'path': 'resources/audio/IF/085_IF_A_T3T3_WQ.wav'},
    {'name': 'resources/audio/IF/449_IF_D_T3T1_WS.wav', 'path': 'resources/audio/IF/449_IF_D_T3T1_WS.wav'},
    {'name': 'resources/audio/IF/345_IF_C_T3T4_WS.wav', 'path': 'resources/audio/IF/345_IF_C_T3T4_WS.wav'},
    {'name': 'resources/audio/IF/211_IF_B_T3T3_MS.wav', 'path': 'resources/audio/IF/211_IF_B_T3T3_MS.wav'},
    {'name': 'resources/audio/IF/104_IF_A_T4T1_FQ.wav', 'path': 'resources/audio/IF/104_IF_A_T4T1_FQ.wav'},
    {'name': 'resources/audio/IF/001_IF_A_T1T1_WS.wav', 'path': 'resources/audio/IF/001_IF_A_T1T1_WS.wav'},
    {'name': 'resources/audio/IF/473_IF_D_T3T4_WS.wav', 'path': 'resources/audio/IF/473_IF_D_T3T4_WS.wav'},
    {'name': 'resources/audio/IF/447_IF_D_T2T4_MQ.wav', 'path': 'resources/audio/IF/447_IF_D_T2T4_MQ.wav'},
    {'name': 'resources/audio/IF/493_IF_D_T4T2_WQ.wav', 'path': 'resources/audio/IF/493_IF_D_T4T2_WQ.wav'},
    {'name': 'resources/audio/IF/510_IF_D_T4T4_IQ.wav', 'path': 'resources/audio/IF/510_IF_D_T4T4_IQ.wav'},
    {'name': 'resources/audio/IF/099_IF_A_T4T1_MS.wav', 'path': 'resources/audio/IF/099_IF_A_T4T1_MS.wav'},
    {'name': 'resources/audio/IF/428_IF_D_T2T2_FS.wav', 'path': 'resources/audio/IF/428_IF_D_T2T2_FS.wav'},
    {'name': 'resources/audio/IF/120_IF_A_T4T3_FQ.wav', 'path': 'resources/audio/IF/120_IF_A_T4T3_FQ.wav'},
    {'name': 'resources/audio/IF/359_IF_C_T4T1_MQ.wav', 'path': 'resources/audio/IF/359_IF_C_T4T1_MQ.wav'},
    {'name': 'resources/audio/IF/090_IF_A_T3T4_IS.wav', 'path': 'resources/audio/IF/090_IF_A_T3T4_IS.wav'},
    {'name': 'resources/audio/IF/231_IF_B_T4T1_MQ.wav', 'path': 'resources/audio/IF/231_IF_B_T4T1_MQ.wav'},
    {'name': 'resources/audio/IF/390_IF_D_T1T1_IQ.wav', 'path': 'resources/audio/IF/390_IF_D_T1T1_IQ.wav'},
    {'name': 'resources/audio/IF/052_IF_A_T2T3_FS.wav', 'path': 'resources/audio/IF/052_IF_A_T2T3_FS.wav'},
    {'name': 'resources/audio/IF/020_IF_A_T1T3_FS.wav', 'path': 'resources/audio/IF/020_IF_A_T1T3_FS.wav'},
    {'name': 'resources/audio/IF/491_IF_D_T4T2_MS.wav', 'path': 'resources/audio/IF/491_IF_D_T4T2_MS.wav'},
    {'name': 'resources/audio/IF/261_IF_C_T1T1_WQ.wav', 'path': 'resources/audio/IF/261_IF_C_T1T1_WQ.wav'},
    {'name': 'resources/audio/IF/027_IF_A_T1T4_MS.wav', 'path': 'resources/audio/IF/027_IF_A_T1T4_MS.wav'},
    {'name': 'resources/audio/IF/486_IF_D_T4T1_IQ.wav', 'path': 'resources/audio/IF/486_IF_D_T4T1_IQ.wav'},
    {'name': 'resources/audio/IF/290_IF_C_T2T1_IS.wav', 'path': 'resources/audio/IF/290_IF_C_T2T1_IS.wav'},
    {'name': 'resources/audio/IF/379_IF_C_T4T4_MS.wav', 'path': 'resources/audio/IF/379_IF_C_T4T4_MS.wav'},
    {'name': 'resources/audio/IF/224_IF_B_T3T4_FQ.wav', 'path': 'resources/audio/IF/224_IF_B_T3T4_FQ.wav'},
    {'name': 'resources/audio/IF/399_IF_D_T1T2_MQ.wav', 'path': 'resources/audio/IF/399_IF_D_T1T2_MQ.wav'},
    {'name': 'resources/audio/IF/236_IF_B_T4T2_FS.wav', 'path': 'resources/audio/IF/236_IF_B_T4T2_FS.wav'},
    {'name': 'resources/audio/IF/134_IF_B_T1T1_IQ.wav', 'path': 'resources/audio/IF/134_IF_B_T1T1_IQ.wav'},
    {'name': 'resources/audio/IF/448_IF_D_T2T4_FQ.wav', 'path': 'resources/audio/IF/448_IF_D_T2T4_FQ.wav'},
    {'name': 'resources/audio/IF/248_IF_B_T4T3_FQ.wav', 'path': 'resources/audio/IF/248_IF_B_T4T3_FQ.wav'},
    {'name': 'resources/audio/IF/106_IF_A_T4T2_IS.wav', 'path': 'resources/audio/IF/106_IF_A_T4T2_IS.wav'},
    {'name': 'resources/audio/IF/079_IF_A_T3T2_MQ.wav', 'path': 'resources/audio/IF/079_IF_A_T3T2_MQ.wav'},
    {'name': 'resources/audio/IF/306_IF_C_T2T3_IS.wav', 'path': 'resources/audio/IF/306_IF_C_T2T3_IS.wav'},
    {'name': 'resources/audio/IF/327_IF_C_T3T1_MQ.wav', 'path': 'resources/audio/IF/327_IF_C_T3T1_MQ.wav'},
    {'name': 'resources/audio/IF/169_IF_B_T2T2_WS.wav', 'path': 'resources/audio/IF/169_IF_B_T2T2_WS.wav'},
    {'name': 'resources/audio/IF/400_IF_D_T1T2_FQ.wav', 'path': 'resources/audio/IF/400_IF_D_T1T2_FQ.wav'},
    {'name': 'resources/audio/IF/065_IF_A_T3T1_WS.wav', 'path': 'resources/audio/IF/065_IF_A_T3T1_WS.wav'},
    {'name': 'resources/audio/IF/009_IF_A_T1T2_WS.wav', 'path': 'resources/audio/IF/009_IF_A_T1T2_WS.wav'},
    {'name': 'resources/audio/IF/216_IF_B_T3T3_FQ.wav', 'path': 'resources/audio/IF/216_IF_B_T3T3_FQ.wav'},
    {'name': 'resources/audio/IF/142_IF_B_T1T2_IQ.wav', 'path': 'resources/audio/IF/142_IF_B_T1T2_IQ.wav'},
    {'name': 'resources/audio/IF/234_IF_B_T4T2_IS.wav', 'path': 'resources/audio/IF/234_IF_B_T4T2_IS.wav'},
    {'name': 'resources/audio/IF/464_IF_D_T3T2_FQ.wav', 'path': 'resources/audio/IF/464_IF_D_T3T2_FQ.wav'},
    {'name': 'resources/audio/IF/018_IF_A_T1T3_IS.wav', 'path': 'resources/audio/IF/018_IF_A_T1T3_IS.wav'},
    {'name': 'resources/audio/IF/455_IF_D_T3T1_MQ.wav', 'path': 'resources/audio/IF/455_IF_D_T3T1_MQ.wav'},
    {'name': 'resources/audio/IF/274_IF_C_T1T3_IS.wav', 'path': 'resources/audio/IF/274_IF_C_T1T3_IS.wav'},
    {'name': 'resources/audio/IF/187_IF_B_T2T4_MS.wav', 'path': 'resources/audio/IF/187_IF_B_T2T4_MS.wav'},
    {'name': 'resources/audio/IF/492_IF_D_T4T2_FS.wav', 'path': 'resources/audio/IF/492_IF_D_T4T2_FS.wav'},
    {'name': 'resources/audio/IF/056_IF_A_T2T3_FQ.wav', 'path': 'resources/audio/IF/056_IF_A_T2T3_FQ.wav'},
    {'name': 'resources/audio/IF/196_IF_B_T3T1_FS.wav', 'path': 'resources/audio/IF/196_IF_B_T3T1_FS.wav'},
    {'name': 'resources/audio/IF/277_IF_C_T1T3_WQ.wav', 'path': 'resources/audio/IF/277_IF_C_T1T3_WQ.wav'},
    {'name': 'resources/audio/IF/479_IF_D_T3T4_MQ.wav', 'path': 'resources/audio/IF/479_IF_D_T3T4_MQ.wav'},
    {'name': 'resources/audio/IF/257_IF_C_T1T1_WS.wav', 'path': 'resources/audio/IF/257_IF_C_T1T1_WS.wav'},
    {'name': 'resources/audio/IF/301_IF_C_T2T2_WQ.wav', 'path': 'resources/audio/IF/301_IF_C_T2T2_WQ.wav'},
    {'name': 'resources/audio/IF/507_IF_D_T4T4_MS.wav', 'path': 'resources/audio/IF/507_IF_D_T4T4_MS.wav'},
    {'name': 'resources/audio/IF/374_IF_C_T4T3_IQ.wav', 'path': 'resources/audio/IF/374_IF_C_T4T3_IQ.wav'},
    {'name': 'resources/audio/IF/462_IF_D_T3T2_IQ.wav', 'path': 'resources/audio/IF/462_IF_D_T3T2_IQ.wav'},
    {'name': 'resources/audio/IF/162_IF_B_T2T1_IS.wav', 'path': 'resources/audio/IF/162_IF_B_T2T1_IS.wav'},
    {'name': 'resources/audio/IF/075_IF_A_T3T2_MS.wav', 'path': 'resources/audio/IF/075_IF_A_T3T2_MS.wav'},
    {'name': 'resources/audio/IF/013_IF_A_T1T2_WQ.wav', 'path': 'resources/audio/IF/013_IF_A_T1T2_WQ.wav'},
    {'name': 'resources/audio/IF/459_IF_D_T3T2_MS.wav', 'path': 'resources/audio/IF/459_IF_D_T3T2_MS.wav'},
    {'name': 'resources/audio/IF/453_IF_D_T3T1_WQ.wav', 'path': 'resources/audio/IF/453_IF_D_T3T1_WQ.wav'},
    {'name': 'resources/audio/IF/338_IF_C_T3T3_IS.wav', 'path': 'resources/audio/IF/338_IF_C_T3T3_IS.wav'},
    {'name': 'resources/audio/IF/146_IF_B_T1T3_IS.wav', 'path': 'resources/audio/IF/146_IF_B_T1T3_IS.wav'},
    {'name': 'resources/audio/IF/286_IF_C_T1T4_IQ.wav', 'path': 'resources/audio/IF/286_IF_C_T1T4_IQ.wav'},
    {'name': 'resources/audio/IF/445_IF_D_T2T4_WQ.wav', 'path': 'resources/audio/IF/445_IF_D_T2T4_WQ.wav'},
    {'name': 'resources/audio/IF/209_IF_B_T3T3_WS.wav', 'path': 'resources/audio/IF/209_IF_B_T3T3_WS.wav'},
    {'name': 'resources/audio/IF/123_IF_A_T4T4_MS.wav', 'path': 'resources/audio/IF/123_IF_A_T4T4_MS.wav'},
    {'name': 'resources/audio/IF/320_IF_C_T2T4_FQ.wav', 'path': 'resources/audio/IF/320_IF_C_T2T4_FQ.wav'},
    {'name': 'resources/audio/IF/089_IF_A_T3T4_WS.wav', 'path': 'resources/audio/IF/089_IF_A_T3T4_WS.wav'},
    {'name': 'resources/audio/IF/002_IF_A_T1T1_IS.wav', 'path': 'resources/audio/IF/002_IF_A_T1T1_IS.wav'},
    {'name': 'resources/audio/IF/073_IF_A_T3T2_WS.wav', 'path': 'resources/audio/IF/073_IF_A_T3T2_WS.wav'},
    {'name': 'resources/audio/IF/096_IF_A_T3T4_FQ.wav', 'path': 'resources/audio/IF/096_IF_A_T3T4_FQ.wav'},
    {'name': 'resources/audio/IF/189_IF_B_T2T4_WQ.wav', 'path': 'resources/audio/IF/189_IF_B_T2T4_WQ.wav'},
    {'name': 'resources/audio/IF/467_IF_D_T3T3_MS.wav', 'path': 'resources/audio/IF/467_IF_D_T3T3_MS.wav'},
    {'name': 'resources/audio/IF/246_IF_B_T4T3_IQ.wav', 'path': 'resources/audio/IF/246_IF_B_T4T3_IQ.wav'},
    {'name': 'resources/audio/IF/181_IF_B_T2T3_WQ.wav', 'path': 'resources/audio/IF/181_IF_B_T2T3_WQ.wav'},
    {'name': 'resources/audio/IF/043_IF_A_T2T2_MS.wav', 'path': 'resources/audio/IF/043_IF_A_T2T2_MS.wav'},
    {'name': 'resources/audio/IF/249_IF_B_T4T4_WS.wav', 'path': 'resources/audio/IF/249_IF_B_T4T4_WS.wav'},
    {'name': 'resources/audio/IF/469_IF_D_T3T3_WQ.wav', 'path': 'resources/audio/IF/469_IF_D_T3T3_WQ.wav'},
    {'name': 'resources/audio/IF/115_IF_A_T4T3_MS.wav', 'path': 'resources/audio/IF/115_IF_A_T4T3_MS.wav'},
    {'name': 'resources/audio/IF/003_IF_A_T1T1_MS.wav', 'path': 'resources/audio/IF/003_IF_A_T1T1_MS.wav'},
    {'name': 'resources/audio/IF/317_IF_C_T2T4_WQ.wav', 'path': 'resources/audio/IF/317_IF_C_T2T4_WQ.wav'},
    {'name': 'resources/audio/IF/282_IF_C_T1T4_IS.wav', 'path': 'resources/audio/IF/282_IF_C_T1T4_IS.wav'},
    {'name': 'resources/audio/IF/173_IF_B_T2T2_WQ.wav', 'path': 'resources/audio/IF/173_IF_B_T2T2_WQ.wav'},
    {'name': 'resources/audio/IF/456_IF_D_T3T1_FQ.wav', 'path': 'resources/audio/IF/456_IF_D_T3T1_FQ.wav'},
    {'name': 'resources/audio/IF/045_IF_A_T2T2_WQ.wav', 'path': 'resources/audio/IF/045_IF_A_T2T2_WQ.wav'},
    {'name': 'resources/audio/IF/100_IF_A_T4T1_FS.wav', 'path': 'resources/audio/IF/100_IF_A_T4T1_FS.wav'},
    {'name': 'resources/audio/IF/054_IF_A_T2T3_IQ.wav', 'path': 'resources/audio/IF/054_IF_A_T2T3_IQ.wav'},
    {'name': 'resources/audio/IF/444_IF_D_T2T4_FS.wav', 'path': 'resources/audio/IF/444_IF_D_T2T4_FS.wav'},
    {'name': 'resources/audio/IF/466_IF_D_T3T3_IS.wav', 'path': 'resources/audio/IF/466_IF_D_T3T3_IS.wav'},
    {'name': 'resources/audio/IF/205_IF_B_T3T2_WQ.wav', 'path': 'resources/audio/IF/205_IF_B_T3T2_WQ.wav'},
    {'name': 'resources/audio/IF/149_IF_B_T1T3_WQ.wav', 'path': 'resources/audio/IF/149_IF_B_T1T3_WQ.wav'},
    {'name': 'resources/audio/IF/031_IF_A_T1T4_MQ.wav', 'path': 'resources/audio/IF/031_IF_A_T1T4_MQ.wav'},
    {'name': 'resources/audio/IF/465_IF_D_T3T3_WS.wav', 'path': 'resources/audio/IF/465_IF_D_T3T3_WS.wav'},
    {'name': 'resources/audio/IF/355_IF_C_T4T1_MS.wav', 'path': 'resources/audio/IF/355_IF_C_T4T1_MS.wav'},
    {'name': 'resources/audio/IF/367_IF_C_T4T2_MQ.wav', 'path': 'resources/audio/IF/367_IF_C_T4T2_MQ.wav'},
    {'name': 'resources/audio/IF/504_IF_D_T4T3_FQ.wav', 'path': 'resources/audio/IF/504_IF_D_T4T3_FQ.wav'},
    {'name': 'resources/audio/IF/389_IF_D_T1T1_WQ.wav', 'path': 'resources/audio/IF/389_IF_D_T1T1_WQ.wav'},
    {'name': 'resources/audio/IF/093_IF_A_T3T4_WQ.wav', 'path': 'resources/audio/IF/093_IF_A_T3T4_WQ.wav'},
    {'name': 'resources/audio/IF/218_IF_B_T3T4_IS.wav', 'path': 'resources/audio/IF/218_IF_B_T3T4_IS.wav'},
    {'name': 'resources/audio/IF/053_IF_A_T2T3_WQ.wav', 'path': 'resources/audio/IF/053_IF_A_T2T3_WQ.wav'},
    {'name': 'resources/audio/IF/081_IF_A_T3T3_WS.wav', 'path': 'resources/audio/IF/081_IF_A_T3T3_WS.wav'},
    {'name': 'resources/audio/IF/424_IF_D_T2T1_FQ.wav', 'path': 'resources/audio/IF/424_IF_D_T2T1_FQ.wav'},
    {'name': 'resources/audio/IF/016_IF_A_T1T2_FQ.wav', 'path': 'resources/audio/IF/016_IF_A_T1T2_FQ.wav'},
    {'name': 'resources/audio/IF/384_IF_C_T4T4_FQ.wav', 'path': 'resources/audio/IF/384_IF_C_T4T4_FQ.wav'},
    {'name': 'resources/audio/IF/163_IF_B_T2T1_MS.wav', 'path': 'resources/audio/IF/163_IF_B_T2T1_MS.wav'},
    {'name': 'resources/audio/IF/086_IF_A_T3T3_IQ.wav', 'path': 'resources/audio/IF/086_IF_A_T3T3_IQ.wav'},
    {'name': 'resources/audio/IF/346_IF_C_T3T4_IS.wav', 'path': 'resources/audio/IF/346_IF_C_T3T4_IS.wav'},
    {'name': 'resources/audio/IF/319_IF_C_T2T4_MQ.wav', 'path': 'resources/audio/IF/319_IF_C_T2T4_MQ.wav'},
    {'name': 'resources/audio/IF/365_IF_C_T4T2_WQ.wav', 'path': 'resources/audio/IF/365_IF_C_T4T2_WQ.wav'},
    {'name': 'resources/audio/IF/159_IF_B_T1T4_MQ.wav', 'path': 'resources/audio/IF/159_IF_B_T1T4_MQ.wav'},
    {'name': 'resources/audio/IF/194_IF_B_T3T1_IS.wav', 'path': 'resources/audio/IF/194_IF_B_T3T1_IS.wav'},
    {'name': 'resources/audio/IF/036_IF_A_T2T1_FS.wav', 'path': 'resources/audio/IF/036_IF_A_T2T1_FS.wav'},
    {'name': 'resources/audio/IF/141_IF_B_T1T2_WQ.wav', 'path': 'resources/audio/IF/141_IF_B_T1T2_WQ.wav'},
    {'name': 'resources/audio/IF/332_IF_C_T3T2_FS.wav', 'path': 'resources/audio/IF/332_IF_C_T3T2_FS.wav'},
    {'name': 'resources/audio/IF/413_IF_D_T1T4_WQ.wav', 'path': 'resources/audio/IF/413_IF_D_T1T4_WQ.wav'},
    {'name': 'resources/audio/IF/188_IF_B_T2T4_FS.wav', 'path': 'resources/audio/IF/188_IF_B_T2T4_FS.wav'},
    {'name': 'resources/audio/IF/042_IF_A_T2T2_IS.wav', 'path': 'resources/audio/IF/042_IF_A_T2T2_IS.wav'},
    {'name': 'resources/audio/IF/416_IF_D_T1T4_FQ.wav', 'path': 'resources/audio/IF/416_IF_D_T1T4_FQ.wav'},
    {'name': 'resources/audio/IF/489_IF_D_T4T2_WS.wav', 'path': 'resources/audio/IF/489_IF_D_T4T2_WS.wav'},
    {'name': 'resources/audio/IF/291_IF_C_T2T1_MS.wav', 'path': 'resources/audio/IF/291_IF_C_T2T1_MS.wav'},
    {'name': 'resources/audio/IF/037_IF_A_T2T1_WQ.wav', 'path': 'resources/audio/IF/037_IF_A_T2T1_WQ.wav'},
    {'name': 'resources/audio/IF/122_IF_A_T4T4_IS.wav', 'path': 'resources/audio/IF/122_IF_A_T4T4_IS.wav'},
    {'name': 'resources/audio/IF/143_IF_B_T1T2_MQ.wav', 'path': 'resources/audio/IF/143_IF_B_T1T2_MQ.wav'},
    {'name': 'resources/audio/IF/430_IF_D_T2T2_IQ.wav', 'path': 'resources/audio/IF/430_IF_D_T2T2_IQ.wav'},
    {'name': 'resources/audio/IF/029_IF_A_T1T4_WQ.wav', 'path': 'resources/audio/IF/029_IF_A_T1T4_WQ.wav'},
    {'name': 'resources/audio/IF/340_IF_C_T3T3_FS.wav', 'path': 'resources/audio/IF/340_IF_C_T3T3_FS.wav'},
    {'name': 'resources/audio/IF/127_IF_A_T4T4_MQ.wav', 'path': 'resources/audio/IF/127_IF_A_T4T4_MQ.wav'},
    {'name': 'resources/audio/IF/154_IF_B_T1T4_IS.wav', 'path': 'resources/audio/IF/154_IF_B_T1T4_IS.wav'},
    {'name': 'resources/audio/IF/035_IF_A_T2T1_MS.wav', 'path': 'resources/audio/IF/035_IF_A_T2T1_MS.wav'},
    {'name': 'resources/audio/IF/041_IF_A_T2T2_WS.wav', 'path': 'resources/audio/IF/041_IF_A_T2T2_WS.wav'},
    {'name': 'resources/audio/IF/470_IF_D_T3T3_IQ.wav', 'path': 'resources/audio/IF/470_IF_D_T3T3_IQ.wav'},
    {'name': 'resources/audio/IF/157_IF_B_T1T4_WQ.wav', 'path': 'resources/audio/IF/157_IF_B_T1T4_WQ.wav'},
    {'name': 'resources/audio/IF/431_IF_D_T2T2_MQ.wav', 'path': 'resources/audio/IF/431_IF_D_T2T2_MQ.wav'},
    {'name': 'resources/audio/IF/443_IF_D_T2T4_MS.wav', 'path': 'resources/audio/IF/443_IF_D_T2T4_MS.wav'},
    {'name': 'resources/audio/IF/484_IF_D_T4T1_FS.wav', 'path': 'resources/audio/IF/484_IF_D_T4T1_FS.wav'},
    {'name': 'resources/audio/IF/011_IF_A_T1T2_MS.wav', 'path': 'resources/audio/IF/011_IF_A_T1T2_MS.wav'},
    {'name': 'resources/audio/IF/288_IF_C_T1T4_FQ.wav', 'path': 'resources/audio/IF/288_IF_C_T1T4_FQ.wav'},
    {'name': 'resources/audio/IF/227_IF_B_T4T1_MS.wav', 'path': 'resources/audio/IF/227_IF_B_T4T1_MS.wav'},
    {'name': 'resources/audio/IF/368_IF_C_T4T2_FQ.wav', 'path': 'resources/audio/IF/368_IF_C_T4T2_FQ.wav'},
    {'name': 'resources/audio/IF/313_IF_C_T2T4_WS.wav', 'path': 'resources/audio/IF/313_IF_C_T2T4_WS.wav'},
    {'name': 'resources/audio/IF/271_IF_C_T1T2_MQ.wav', 'path': 'resources/audio/IF/271_IF_C_T1T2_MQ.wav'},
    {'name': 'resources/audio/IF/140_IF_B_T1T2_FS.wav', 'path': 'resources/audio/IF/140_IF_B_T1T2_FS.wav'},
    {'name': 'resources/audio/IF/022_IF_A_T1T3_IQ.wav', 'path': 'resources/audio/IF/022_IF_A_T1T3_IQ.wav'},
    {'name': 'resources/audio/IF/195_IF_B_T3T1_MS.wav', 'path': 'resources/audio/IF/195_IF_B_T3T1_MS.wav'},
    {'name': 'resources/audio/IF/503_IF_D_T4T3_MQ.wav', 'path': 'resources/audio/IF/503_IF_D_T4T3_MQ.wav'},
    {'name': 'resources/audio/IF/474_IF_D_T3T4_IS.wav', 'path': 'resources/audio/IF/474_IF_D_T3T4_IS.wav'},
    {'name': 'resources/audio/IF/343_IF_C_T3T3_MQ.wav', 'path': 'resources/audio/IF/343_IF_C_T3T3_MQ.wav'},
    {'name': 'resources/audio/IF/382_IF_C_T4T4_IQ.wav', 'path': 'resources/audio/IF/382_IF_C_T4T4_IQ.wav'},
    {'name': 'resources/audio/IF/283_IF_C_T1T4_MS.wav', 'path': 'resources/audio/IF/283_IF_C_T1T4_MS.wav'},
    {'name': 'resources/audio/IF/256_IF_B_T4T4_FQ.wav', 'path': 'resources/audio/IF/256_IF_B_T4T4_FQ.wav'},
    {'name': 'resources/audio/IF/179_IF_B_T2T3_MS.wav', 'path': 'resources/audio/IF/179_IF_B_T2T3_MS.wav'},
    {'name': 'resources/audio/IF/051_IF_A_T2T3_MS.wav', 'path': 'resources/audio/IF/051_IF_A_T2T3_MS.wav'},
    {'name': 'resources/audio/IF/059_IF_A_T2T4_MS.wav', 'path': 'resources/audio/IF/059_IF_A_T2T4_MS.wav'},
    {'name': 'resources/audio/IF/255_IF_B_T4T4_MQ.wav', 'path': 'resources/audio/IF/255_IF_B_T4T4_MQ.wav'},
    {'name': 'resources/audio/IF/427_IF_D_T2T2_MS.wav', 'path': 'resources/audio/IF/427_IF_D_T2T2_MS.wav'},
    {'name': 'resources/audio/IF/133_IF_B_T1T1_WQ.wav', 'path': 'resources/audio/IF/133_IF_B_T1T1_WQ.wav'},
    {'name': 'resources/audio/IF/150_IF_B_T1T3_IQ.wav', 'path': 'resources/audio/IF/150_IF_B_T1T3_IQ.wav'},
    {'name': 'resources/audio/IF/076_IF_A_T3T2_FS.wav', 'path': 'resources/audio/IF/076_IF_A_T3T2_FS.wav'},
    {'name': 'resources/audio/IF/450_IF_D_T3T1_IS.wav', 'path': 'resources/audio/IF/450_IF_D_T3T1_IS.wav'},
    {'name': 'resources/audio/IF/199_IF_B_T3T1_MQ.wav', 'path': 'resources/audio/IF/199_IF_B_T3T1_MQ.wav'},
    {'name': 'resources/audio/IF/452_IF_D_T3T1_FS.wav', 'path': 'resources/audio/IF/452_IF_D_T3T1_FS.wav'},
    {'name': 'resources/audio/IF/364_IF_C_T4T2_FS.wav', 'path': 'resources/audio/IF/364_IF_C_T4T2_FS.wav'},
    {'name': 'resources/audio/IF/197_IF_B_T3T1_WQ.wav', 'path': 'resources/audio/IF/197_IF_B_T3T1_WQ.wav'},
    {'name': 'resources/audio/IF/297_IF_C_T2T2_WS.wav', 'path': 'resources/audio/IF/297_IF_C_T2T2_WS.wav'},
    {'name': 'resources/audio/IF/309_IF_C_T2T3_WQ.wav', 'path': 'resources/audio/IF/309_IF_C_T2T3_WQ.wav'},
    {'name': 'resources/audio/IF/437_IF_D_T2T3_WQ.wav', 'path': 'resources/audio/IF/437_IF_D_T2T3_WQ.wav'},
    {'name': 'resources/audio/IF/241_IF_B_T4T3_WS.wav', 'path': 'resources/audio/IF/241_IF_B_T4T3_WS.wav'},
    {'name': 'resources/audio/IF/225_IF_B_T4T1_WS.wav', 'path': 'resources/audio/IF/225_IF_B_T4T1_WS.wav'},
    {'name': 'resources/audio/IF/161_IF_B_T2T1_WS.wav', 'path': 'resources/audio/IF/161_IF_B_T2T1_WS.wav'},
    {'name': 'resources/audio/IF/040_IF_A_T2T1_FQ.wav', 'path': 'resources/audio/IF/040_IF_A_T2T1_FQ.wav'},
    {'name': 'resources/audio/IF/315_IF_C_T2T4_MS.wav', 'path': 'resources/audio/IF/315_IF_C_T2T4_MS.wav'},
    {'name': 'resources/audio/IF/278_IF_C_T1T3_IQ.wav', 'path': 'resources/audio/IF/278_IF_C_T1T3_IQ.wav'},
    {'name': 'resources/audio/IF/245_IF_B_T4T3_WQ.wav', 'path': 'resources/audio/IF/245_IF_B_T4T3_WQ.wav'},
    {'name': 'resources/audio/IF/178_IF_B_T2T3_IS.wav', 'path': 'resources/audio/IF/178_IF_B_T2T3_IS.wav'},
    {'name': 'resources/audio/IF/028_IF_A_T1T4_FS.wav', 'path': 'resources/audio/IF/028_IF_A_T1T4_FS.wav'},
    {'name': 'resources/audio/IF/049_IF_A_T2T3_WS.wav', 'path': 'resources/audio/IF/049_IF_A_T2T3_WS.wav'},
    {'name': 'resources/audio/IF/296_IF_C_T2T1_FQ.wav', 'path': 'resources/audio/IF/296_IF_C_T2T1_FQ.wav'},
    {'name': 'resources/audio/IF/182_IF_B_T2T3_IQ.wav', 'path': 'resources/audio/IF/182_IF_B_T2T3_IQ.wav'},
    {'name': 'resources/audio/IF/353_IF_C_T4T1_WS.wav', 'path': 'resources/audio/IF/353_IF_C_T4T1_WS.wav'},
    {'name': 'resources/audio/IF/501_IF_D_T4T3_WQ.wav', 'path': 'resources/audio/IF/501_IF_D_T4T3_WQ.wav'},
    {'name': 'resources/audio/IF/460_IF_D_T3T2_FS.wav', 'path': 'resources/audio/IF/460_IF_D_T3T2_FS.wav'},
    {'name': 'resources/audio/IF/487_IF_D_T4T1_MQ.wav', 'path': 'resources/audio/IF/487_IF_D_T4T1_MQ.wav'},
    {'name': 'resources/audio/IF/405_IF_D_T1T3_WQ.wav', 'path': 'resources/audio/IF/405_IF_D_T1T3_WQ.wav'},
    {'name': 'resources/audio/IF/500_IF_D_T4T3_FS.wav', 'path': 'resources/audio/IF/500_IF_D_T4T3_FS.wav'},
    {'name': 'resources/audio/IF/358_IF_C_T4T1_IQ.wav', 'path': 'resources/audio/IF/358_IF_C_T4T1_IQ.wav'},
    {'name': 'resources/audio/IF/376_IF_C_T4T3_FQ.wav', 'path': 'resources/audio/IF/376_IF_C_T4T3_FQ.wav'},
    {'name': 'resources/audio/IF/457_IF_D_T3T2_WS.wav', 'path': 'resources/audio/IF/457_IF_D_T3T2_WS.wav'},
    {'name': 'resources/audio/IF/220_IF_B_T3T4_FS.wav', 'path': 'resources/audio/IF/220_IF_B_T3T4_FS.wav'},
    {'name': 'resources/audio/IF/302_IF_C_T2T2_IQ.wav', 'path': 'resources/audio/IF/302_IF_C_T2T2_IQ.wav'},
    {'name': 'resources/audio/IF/050_IF_A_T2T3_IS.wav', 'path': 'resources/audio/IF/050_IF_A_T2T3_IS.wav'},
    {'name': 'resources/audio/IF/471_IF_D_T3T3_MQ.wav', 'path': 'resources/audio/IF/471_IF_D_T3T3_MQ.wav'},
    {'name': 'resources/audio/IF/010_IF_A_T1T2_IS.wav', 'path': 'resources/audio/IF/010_IF_A_T1T2_IS.wav'},
    {'name': 'resources/audio/IF/039_IF_A_T2T1_MQ.wav', 'path': 'resources/audio/IF/039_IF_A_T2T1_MQ.wav'},
    {'name': 'resources/audio/IF/308_IF_C_T2T3_FS.wav', 'path': 'resources/audio/IF/308_IF_C_T2T3_FS.wav'},
    {'name': 'resources/audio/IF/472_IF_D_T3T3_FQ.wav', 'path': 'resources/audio/IF/472_IF_D_T3T3_FQ.wav'},
    {'name': 'resources/audio/IF/235_IF_B_T4T2_MS.wav', 'path': 'resources/audio/IF/235_IF_B_T4T2_MS.wav'},
    {'name': 'resources/audio/IF/247_IF_B_T4T3_MQ.wav', 'path': 'resources/audio/IF/247_IF_B_T4T3_MQ.wav'},
    {'name': 'resources/audio/IF/335_IF_C_T3T2_MQ.wav', 'path': 'resources/audio/IF/335_IF_C_T3T2_MQ.wav'},
    {'name': 'resources/audio/IF/263_IF_C_T1T1_MQ.wav', 'path': 'resources/audio/IF/263_IF_C_T1T1_MQ.wav'},
    {'name': 'resources/audio/IF/107_IF_A_T4T2_MS.wav', 'path': 'resources/audio/IF/107_IF_A_T4T2_MS.wav'},
    {'name': 'resources/audio/IF/135_IF_B_T1T1_MQ.wav', 'path': 'resources/audio/IF/135_IF_B_T1T1_MQ.wav'},
    {'name': 'resources/audio/IF/488_IF_D_T4T1_FQ.wav', 'path': 'resources/audio/IF/488_IF_D_T4T1_FQ.wav'},
    {'name': 'resources/audio/IF/326_IF_C_T3T1_IQ.wav', 'path': 'resources/audio/IF/326_IF_C_T3T1_IQ.wav'},
    {'name': 'resources/audio/IF/347_IF_C_T3T4_MS.wav', 'path': 'resources/audio/IF/347_IF_C_T3T4_MS.wav'},
    {'name': 'resources/audio/IF/111_IF_A_T4T2_MQ.wav', 'path': 'resources/audio/IF/111_IF_A_T4T2_MQ.wav'},
    {'name': 'resources/audio/IF/264_IF_C_T1T1_FQ.wav', 'path': 'resources/audio/IF/264_IF_C_T1T1_FQ.wav'},
    {'name': 'resources/audio/IF/433_IF_D_T2T3_WS.wav', 'path': 'resources/audio/IF/433_IF_D_T2T3_WS.wav'},
    {'name': 'resources/audio/IF/408_IF_D_T1T3_FQ.wav', 'path': 'resources/audio/IF/408_IF_D_T1T3_FQ.wav'},
    {'name': 'resources/audio/IF/410_IF_D_T1T4_IS.wav', 'path': 'resources/audio/IF/410_IF_D_T1T4_IS.wav'},
    {'name': 'resources/audio/IF/289_IF_C_T2T1_WS.wav', 'path': 'resources/audio/IF/289_IF_C_T2T1_WS.wav'},
    {'name': 'resources/audio/IF/072_IF_A_T3T1_FQ.wav', 'path': 'resources/audio/IF/072_IF_A_T3T1_FQ.wav'},
    {'name': 'resources/audio/IF/138_IF_B_T1T2_IS.wav', 'path': 'resources/audio/IF/138_IF_B_T1T2_IS.wav'},
    {'name': 'resources/audio/IF/417_IF_D_T2T1_WS.wav', 'path': 'resources/audio/IF/417_IF_D_T2T1_WS.wav'},
    {'name': 'resources/audio/IF/339_IF_C_T3T3_MS.wav', 'path': 'resources/audio/IF/339_IF_C_T3T3_MS.wav'},
    {'name': 'resources/audio/IF/229_IF_B_T4T1_WQ.wav', 'path': 'resources/audio/IF/229_IF_B_T4T1_WQ.wav'},
    {'name': 'resources/audio/IF/210_IF_B_T3T3_IS.wav', 'path': 'resources/audio/IF/210_IF_B_T3T3_IS.wav'},
    {'name': 'resources/audio/IF/348_IF_C_T3T4_FS.wav', 'path': 'resources/audio/IF/348_IF_C_T3T4_FS.wav'},
    {'name': 'resources/audio/IF/468_IF_D_T3T3_FS.wav', 'path': 'resources/audio/IF/468_IF_D_T3T3_FS.wav'},
    {'name': 'resources/audio/IF/109_IF_A_T4T2_WQ.wav', 'path': 'resources/audio/IF/109_IF_A_T4T2_WQ.wav'},
    {'name': 'resources/audio/IF/401_IF_D_T1T3_WS.wav', 'path': 'resources/audio/IF/401_IF_D_T1T3_WS.wav'},
    {'name': 'resources/audio/IF/061_IF_A_T2T4_WQ.wav', 'path': 'resources/audio/IF/061_IF_A_T2T4_WQ.wav'},
    {'name': 'resources/audio/IF/316_IF_C_T2T4_FS.wav', 'path': 'resources/audio/IF/316_IF_C_T2T4_FS.wav'},
    {'name': 'resources/audio/IF/420_IF_D_T2T1_FS.wav', 'path': 'resources/audio/IF/420_IF_D_T2T1_FS.wav'},
    {'name': 'resources/audio/IF/480_IF_D_T3T4_FQ.wav', 'path': 'resources/audio/IF/480_IF_D_T3T4_FQ.wav'},
    {'name': 'resources/audio/IF/158_IF_B_T1T4_IQ.wav', 'path': 'resources/audio/IF/158_IF_B_T1T4_IQ.wav'},
    {'name': 'resources/audio/IF/412_IF_D_T1T4_FS.wav', 'path': 'resources/audio/IF/412_IF_D_T1T4_FS.wav'},
    {'name': 'resources/audio/IF/023_IF_A_T1T3_MQ.wav', 'path': 'resources/audio/IF/023_IF_A_T1T3_MQ.wav'},
    {'name': 'resources/audio/IF/116_IF_A_T4T3_FS.wav', 'path': 'resources/audio/IF/116_IF_A_T4T3_FS.wav'},
    {'name': 'resources/audio/IF/015_IF_A_T1T2_MQ.wav', 'path': 'resources/audio/IF/015_IF_A_T1T2_MQ.wav'},
    {'name': 'resources/audio/IF/213_IF_B_T3T3_WQ.wav', 'path': 'resources/audio/IF/213_IF_B_T3T3_WQ.wav'},
    {'name': 'resources/audio/IF/304_IF_C_T2T2_FQ.wav', 'path': 'resources/audio/IF/304_IF_C_T2T2_FQ.wav'},
    {'name': 'resources/audio/IF/442_IF_D_T2T4_IS.wav', 'path': 'resources/audio/IF/442_IF_D_T2T4_IS.wav'},
    {'name': 'resources/audio/IF/425_IF_D_T2T2_WS.wav', 'path': 'resources/audio/IF/425_IF_D_T2T2_WS.wav'},
    {'name': 'resources/audio/IF/221_IF_B_T3T4_WQ.wav', 'path': 'resources/audio/IF/221_IF_B_T3T4_WQ.wav'},
    {'name': 'resources/audio/IF/239_IF_B_T4T2_MQ.wav', 'path': 'resources/audio/IF/239_IF_B_T4T2_MQ.wav'},
    {'name': 'resources/audio/IF/172_IF_B_T2T2_FS.wav', 'path': 'resources/audio/IF/172_IF_B_T2T2_FS.wav'},
    {'name': 'resources/audio/IF/228_IF_B_T4T1_FS.wav', 'path': 'resources/audio/IF/228_IF_B_T4T1_FS.wav'},
    {'name': 'resources/audio/IF/330_IF_C_T3T2_IS.wav', 'path': 'resources/audio/IF/330_IF_C_T3T2_IS.wav'},
    {'name': 'resources/audio/IF/024_IF_A_T1T3_FQ.wav', 'path': 'resources/audio/IF/024_IF_A_T1T3_FQ.wav'},
    {'name': 'resources/audio/IF/380_IF_C_T4T4_FS.wav', 'path': 'resources/audio/IF/380_IF_C_T4T4_FS.wav'},
    {'name': 'resources/audio/IF/124_IF_A_T4T4_FS.wav', 'path': 'resources/audio/IF/124_IF_A_T4T4_FS.wav'},
    {'name': 'resources/audio/IF/299_IF_C_T2T2_MS.wav', 'path': 'resources/audio/IF/299_IF_C_T2T2_MS.wav'},
    {'name': 'resources/audio/IF/048_IF_A_T2T2_FQ.wav', 'path': 'resources/audio/IF/048_IF_A_T2T2_FQ.wav'},
    {'name': 'resources/audio/IF/252_IF_B_T4T4_FS.wav', 'path': 'resources/audio/IF/252_IF_B_T4T4_FS.wav'},
    {'name': 'resources/audio/IF/214_IF_B_T3T3_IQ.wav', 'path': 'resources/audio/IF/214_IF_B_T3T3_IQ.wav'},
    {'name': 'resources/audio/IF/378_IF_C_T4T4_IS.wav', 'path': 'resources/audio/IF/378_IF_C_T4T4_IS.wav'},
    {'name': 'resources/audio/IF/139_IF_B_T1T2_MS.wav', 'path': 'resources/audio/IF/139_IF_B_T1T2_MS.wav'},
    {'name': 'resources/audio/IF/267_IF_C_T1T2_MS.wav', 'path': 'resources/audio/IF/267_IF_C_T1T2_MS.wav'},
    {'name': 'resources/audio/IF/344_IF_C_T3T3_FQ.wav', 'path': 'resources/audio/IF/344_IF_C_T3T3_FQ.wav'},
    {'name': 'resources/audio/IF/070_IF_A_T3T1_IQ.wav', 'path': 'resources/audio/IF/070_IF_A_T3T1_IQ.wav'},
    {'name': 'resources/audio/IF/322_IF_C_T3T1_IS.wav', 'path': 'resources/audio/IF/322_IF_C_T3T1_IS.wav'},
    {'name': 'resources/audio/IF/198_IF_B_T3T1_IQ.wav', 'path': 'resources/audio/IF/198_IF_B_T3T1_IQ.wav'},
    {'name': 'resources/audio/IF/411_IF_D_T1T4_MS.wav', 'path': 'resources/audio/IF/411_IF_D_T1T4_MS.wav'},
    {'name': 'resources/audio/IF/082_IF_A_T3T3_IS.wav', 'path': 'resources/audio/IF/082_IF_A_T3T3_IS.wav'},
    {'name': 'resources/audio/IF/174_IF_B_T2T2_IQ.wav', 'path': 'resources/audio/IF/174_IF_B_T2T2_IQ.wav'},
    {'name': 'resources/audio/IF/083_IF_A_T3T3_MS.wav', 'path': 'resources/audio/IF/083_IF_A_T3T3_MS.wav'},
    {'name': 'resources/audio/IF/230_IF_B_T4T1_IQ.wav', 'path': 'resources/audio/IF/230_IF_B_T4T1_IQ.wav'},
    {'name': 'resources/audio/IF/391_IF_D_T1T1_MQ.wav', 'path': 'resources/audio/IF/391_IF_D_T1T1_MQ.wav'},
    {'name': 'resources/audio/IF/062_IF_A_T2T4_IQ.wav', 'path': 'resources/audio/IF/062_IF_A_T2T4_IQ.wav'},
    {'name': 'resources/audio/IF/481_IF_D_T4T1_WS.wav', 'path': 'resources/audio/IF/481_IF_D_T4T1_WS.wav'},
    {'name': 'resources/audio/IF/446_IF_D_T2T4_IQ.wav', 'path': 'resources/audio/IF/446_IF_D_T2T4_IQ.wav'},
    {'name': 'resources/audio/IF/183_IF_B_T2T3_MQ.wav', 'path': 'resources/audio/IF/183_IF_B_T2T3_MQ.wav'},
    {'name': 'resources/audio/IF/063_IF_A_T2T4_MQ.wav', 'path': 'resources/audio/IF/063_IF_A_T2T4_MQ.wav'},
    {'name': 'resources/audio/IF/402_IF_D_T1T3_IS.wav', 'path': 'resources/audio/IF/402_IF_D_T1T3_IS.wav'},
    {'name': 'resources/audio/IF/030_IF_A_T1T4_IQ.wav', 'path': 'resources/audio/IF/030_IF_A_T1T4_IQ.wav'},
    {'name': 'resources/audio/IF/206_IF_B_T3T2_IQ.wav', 'path': 'resources/audio/IF/206_IF_B_T3T2_IQ.wav'},
    {'name': 'resources/audio/IF/215_IF_B_T3T3_MQ.wav', 'path': 'resources/audio/IF/215_IF_B_T3T3_MQ.wav'},
    {'name': 'resources/audio/IF/193_IF_B_T3T1_WS.wav', 'path': 'resources/audio/IF/193_IF_B_T3T1_WS.wav'},
    {'name': 'resources/audio/IF/180_IF_B_T2T3_FS.wav', 'path': 'resources/audio/IF/180_IF_B_T2T3_FS.wav'},
    {'name': 'resources/audio/IF/102_IF_A_T4T1_IQ.wav', 'path': 'resources/audio/IF/102_IF_A_T4T1_IQ.wav'},
    {'name': 'resources/audio/IF/066_IF_A_T3T1_IS.wav', 'path': 'resources/audio/IF/066_IF_A_T3T1_IS.wav'},
    {'name': 'resources/audio/IF/219_IF_B_T3T4_MS.wav', 'path': 'resources/audio/IF/219_IF_B_T3T4_MS.wav'},
    {'name': 'resources/audio/IF/429_IF_D_T2T2_WQ.wav', 'path': 'resources/audio/IF/429_IF_D_T2T2_WQ.wav'},
    {'name': 'resources/audio/IF/502_IF_D_T4T3_IQ.wav', 'path': 'resources/audio/IF/502_IF_D_T4T3_IQ.wav'},
    {'name': 'resources/audio/IF/321_IF_C_T3T1_WS.wav', 'path': 'resources/audio/IF/321_IF_C_T3T1_WS.wav'},
    {'name': 'resources/audio/IF/170_IF_B_T2T2_IS.wav', 'path': 'resources/audio/IF/170_IF_B_T2T2_IS.wav'},
    {'name': 'resources/audio/IF/398_IF_D_T1T2_IQ.wav', 'path': 'resources/audio/IF/398_IF_D_T1T2_IQ.wav'},
    {'name': 'resources/audio/IF/409_IF_D_T1T4_WS.wav', 'path': 'resources/audio/IF/409_IF_D_T1T4_WS.wav'},
    {'name': 'resources/audio/IF/265_IF_C_T1T2_WS.wav', 'path': 'resources/audio/IF/265_IF_C_T1T2_WS.wav'},
    {'name': 'resources/audio/IF/490_IF_D_T4T2_IS.wav', 'path': 'resources/audio/IF/490_IF_D_T4T2_IS.wav'},
    {'name': 'resources/audio/IF/208_IF_B_T3T2_FQ.wav', 'path': 'resources/audio/IF/208_IF_B_T3T2_FQ.wav'},
    {'name': 'resources/audio/IF/160_IF_B_T1T4_FQ.wav', 'path': 'resources/audio/IF/160_IF_B_T1T4_FQ.wav'},
    {'name': 'resources/audio/IF/132_IF_B_T1T1_FS.wav', 'path': 'resources/audio/IF/132_IF_B_T1T1_FS.wav'},
    {'name': 'resources/audio/IF/055_IF_A_T2T3_MQ.wav', 'path': 'resources/audio/IF/055_IF_A_T2T3_MQ.wav'},
    {'name': 'resources/audio/IF/269_IF_C_T1T2_WQ.wav', 'path': 'resources/audio/IF/269_IF_C_T1T2_WQ.wav'},
    {'name': 'resources/audio/IF/186_IF_B_T2T4_IS.wav', 'path': 'resources/audio/IF/186_IF_B_T2T4_IS.wav'},
    {'name': 'resources/audio/IF/461_IF_D_T3T2_WQ.wav', 'path': 'resources/audio/IF/461_IF_D_T3T2_WQ.wav'},
    {'name': 'resources/audio/IF/232_IF_B_T4T1_FQ.wav', 'path': 'resources/audio/IF/232_IF_B_T4T1_FQ.wav'},
    {'name': 'resources/audio/IF/147_IF_B_T1T3_MS.wav', 'path': 'resources/audio/IF/147_IF_B_T1T3_MS.wav'},
    {'name': 'resources/audio/IF/312_IF_C_T2T3_FQ.wav', 'path': 'resources/audio/IF/312_IF_C_T2T3_FQ.wav'},
    {'name': 'resources/audio/IF/108_IF_A_T4T2_FS.wav', 'path': 'resources/audio/IF/108_IF_A_T4T2_FS.wav'},
    {'name': 'resources/audio/IF/038_IF_A_T2T1_IQ.wav', 'path': 'resources/audio/IF/038_IF_A_T2T1_IQ.wav'},
    {'name': 'resources/audio/IF/092_IF_A_T3T4_FS.wav', 'path': 'resources/audio/IF/092_IF_A_T3T4_FS.wav'},
    {'name': 'resources/audio/IF/495_IF_D_T4T2_MQ.wav', 'path': 'resources/audio/IF/495_IF_D_T4T2_MQ.wav'},
    {'name': 'resources/audio/IF/118_IF_A_T4T3_IQ.wav', 'path': 'resources/audio/IF/118_IF_A_T4T3_IQ.wav'},
    {'name': 'resources/audio/IF/258_IF_C_T1T1_IS.wav', 'path': 'resources/audio/IF/258_IF_C_T1T1_IS.wav'},
    {'name': 'resources/audio/IF/148_IF_B_T1T3_FS.wav', 'path': 'resources/audio/IF/148_IF_B_T1T3_FS.wav'},
    {'name': 'resources/audio/IF/250_IF_B_T4T4_IS.wav', 'path': 'resources/audio/IF/250_IF_B_T4T4_IS.wav'},
    {'name': 'resources/audio/IF/270_IF_C_T1T2_IQ.wav', 'path': 'resources/audio/IF/270_IF_C_T1T2_IQ.wav'},
    {'name': 'resources/audio/IF/243_IF_B_T4T3_MS.wav', 'path': 'resources/audio/IF/243_IF_B_T4T3_MS.wav'},
    {'name': 'resources/audio/IF/281_IF_C_T1T4_WS.wav', 'path': 'resources/audio/IF/281_IF_C_T1T4_WS.wav'},
    {'name': 'resources/audio/IF/392_IF_D_T1T1_FQ.wav', 'path': 'resources/audio/IF/392_IF_D_T1T1_FQ.wav'},
    {'name': 'resources/audio/IF/279_IF_C_T1T3_MQ.wav', 'path': 'resources/audio/IF/279_IF_C_T1T3_MQ.wav'},
    {'name': 'resources/audio/IF/383_IF_C_T4T4_MQ.wav', 'path': 'resources/audio/IF/383_IF_C_T4T4_MQ.wav'},
    {'name': 'resources/audio/IF/251_IF_B_T4T4_MS.wav', 'path': 'resources/audio/IF/251_IF_B_T4T4_MS.wav'},
    {'name': 'resources/audio/IF/084_IF_A_T3T3_FS.wav', 'path': 'resources/audio/IF/084_IF_A_T3T3_FS.wav'},
    {'name': 'resources/audio/IF/478_IF_D_T3T4_IQ.wav', 'path': 'resources/audio/IF/478_IF_D_T3T4_IQ.wav'},
    {'name': 'resources/audio/IF/381_IF_C_T4T4_WQ.wav', 'path': 'resources/audio/IF/381_IF_C_T4T4_WQ.wav'},
    {'name': 'resources/audio/IF/276_IF_C_T1T3_FS.wav', 'path': 'resources/audio/IF/276_IF_C_T1T3_FS.wav'},
    {'name': 'resources/audio/IF/369_IF_C_T4T3_WS.wav', 'path': 'resources/audio/IF/369_IF_C_T4T3_WS.wav'},
    {'name': 'resources/audio/IF/406_IF_D_T1T3_IQ.wav', 'path': 'resources/audio/IF/406_IF_D_T1T3_IQ.wav'},
    {'name': 'resources/audio/IF/394_IF_D_T1T2_IS.wav', 'path': 'resources/audio/IF/394_IF_D_T1T2_IS.wav'},
    {'name': 'resources/audio/IF/240_IF_B_T4T2_FQ.wav', 'path': 'resources/audio/IF/240_IF_B_T4T2_FQ.wav'},
    {'name': 'resources/audio/IF/238_IF_B_T4T2_IQ.wav', 'path': 'resources/audio/IF/238_IF_B_T4T2_IQ.wav'},
    {'name': 'resources/audio/IF/253_IF_B_T4T4_WQ.wav', 'path': 'resources/audio/IF/253_IF_B_T4T4_WQ.wav'},
    {'name': 'resources/audio/IF/185_IF_B_T2T4_WS.wav', 'path': 'resources/audio/IF/185_IF_B_T2T4_WS.wav'},
    {'name': 'resources/audio/IF/071_IF_A_T3T1_MQ.wav', 'path': 'resources/audio/IF/071_IF_A_T3T1_MQ.wav'},
    {'name': 'resources/audio/IF/494_IF_D_T4T2_IQ.wav', 'path': 'resources/audio/IF/494_IF_D_T4T2_IQ.wav'},
    {'name': 'resources/audio/IF/021_IF_A_T1T3_WQ.wav', 'path': 'resources/audio/IF/021_IF_A_T1T3_WQ.wav'},
    {'name': 'resources/audio/IF/475_IF_D_T3T4_MS.wav', 'path': 'resources/audio/IF/475_IF_D_T3T4_MS.wav'},
    {'name': 'resources/audio/IF/305_IF_C_T2T3_WS.wav', 'path': 'resources/audio/IF/305_IF_C_T2T3_WS.wav'},
    {'name': 'resources/audio/IF/121_IF_A_T4T4_WS.wav', 'path': 'resources/audio/IF/121_IF_A_T4T4_WS.wav'},
    {'name': 'resources/audio/IF/094_IF_A_T3T4_IQ.wav', 'path': 'resources/audio/IF/094_IF_A_T3T4_IQ.wav'},
    {'name': 'resources/audio/IF/137_IF_B_T1T2_WS.wav', 'path': 'resources/audio/IF/137_IF_B_T1T2_WS.wav'},
    {'name': 'resources/audio/IF/438_IF_D_T2T3_IQ.wav', 'path': 'resources/audio/IF/438_IF_D_T2T3_IQ.wav'},
    {'name': 'resources/audio/IF/360_IF_C_T4T1_FQ.wav', 'path': 'resources/audio/IF/360_IF_C_T4T1_FQ.wav'},
    {'name': 'resources/audio/IF/033_IF_A_T2T1_WS.wav', 'path': 'resources/audio/IF/033_IF_A_T2T1_WS.wav'},
    {'name': 'resources/audio/IF/202_IF_B_T3T2_IS.wav', 'path': 'resources/audio/IF/202_IF_B_T3T2_IS.wav'},
    {'name': 'resources/audio/IF/006_IF_A_T1T1_IQ.wav', 'path': 'resources/audio/IF/006_IF_A_T1T1_IQ.wav'},
    {'name': 'resources/audio/IF/421_IF_D_T2T1_WQ.wav', 'path': 'resources/audio/IF/421_IF_D_T2T1_WQ.wav'},
    {'name': 'resources/audio/IF/441_IF_D_T2T4_WS.wav', 'path': 'resources/audio/IF/441_IF_D_T2T4_WS.wav'},
    {'name': 'resources/audio/IF/101_IF_A_T4T1_WQ.wav', 'path': 'resources/audio/IF/101_IF_A_T4T1_WQ.wav'},
    {'name': 'resources/audio/IF/371_IF_C_T4T3_MS.wav', 'path': 'resources/audio/IF/371_IF_C_T4T3_MS.wav'},
    {'name': 'resources/audio/IF/078_IF_A_T3T2_IQ.wav', 'path': 'resources/audio/IF/078_IF_A_T3T2_IQ.wav'},
    {'name': 'resources/audio/IF/294_IF_C_T2T1_IQ.wav', 'path': 'resources/audio/IF/294_IF_C_T2T1_IQ.wav'},
    {'name': 'resources/audio/IF/155_IF_B_T1T4_MS.wav', 'path': 'resources/audio/IF/155_IF_B_T1T4_MS.wav'},
    {'name': 'resources/audio/IF/509_IF_D_T4T4_WQ.wav', 'path': 'resources/audio/IF/509_IF_D_T4T4_WQ.wav'},
    {'name': 'resources/audio/IF/370_IF_C_T4T3_IS.wav', 'path': 'resources/audio/IF/370_IF_C_T4T3_IS.wav'},
    {'name': 'resources/audio/IF/387_IF_D_T1T1_MS.wav', 'path': 'resources/audio/IF/387_IF_D_T1T1_MS.wav'},
    {'name': 'resources/audio/IF/254_IF_B_T4T4_IQ.wav', 'path': 'resources/audio/IF/254_IF_B_T4T4_IQ.wav'},
    {'name': 'resources/audio/IF/284_IF_C_T1T4_FS.wav', 'path': 'resources/audio/IF/284_IF_C_T1T4_FS.wav'},
    {'name': 'resources/audio/IF/044_IF_A_T2T2_FS.wav', 'path': 'resources/audio/IF/044_IF_A_T2T2_FS.wav'},
    {'name': 'resources/audio/IF/385_IF_D_T1T1_WS.wav', 'path': 'resources/audio/IF/385_IF_D_T1T1_WS.wav'},
    {'name': 'resources/audio/IF/325_IF_C_T3T1_WQ.wav', 'path': 'resources/audio/IF/325_IF_C_T3T1_WQ.wav'},
    {'name': 'resources/audio/IF/204_IF_B_T3T2_FS.wav', 'path': 'resources/audio/IF/204_IF_B_T3T2_FS.wav'},
    {'name': 'resources/audio/IF/131_IF_B_T1T1_MS.wav', 'path': 'resources/audio/IF/131_IF_B_T1T1_MS.wav'},
    {'name': 'resources/audio/IF/129_IF_B_T1T1_WS.wav', 'path': 'resources/audio/IF/129_IF_B_T1T1_WS.wav'},
    {'name': 'resources/audio/IF/414_IF_D_T1T4_IQ.wav', 'path': 'resources/audio/IF/414_IF_D_T1T4_IQ.wav'},
    {'name': 'resources/audio/IF/333_IF_C_T3T2_WQ.wav', 'path': 'resources/audio/IF/333_IF_C_T3T2_WQ.wav'},
    {'name': 'resources/audio/IF/126_IF_A_T4T4_IQ.wav', 'path': 'resources/audio/IF/126_IF_A_T4T4_IQ.wav'},
    {'name': 'resources/audio/IF/259_IF_C_T1T1_MS.wav', 'path': 'resources/audio/IF/259_IF_C_T1T1_MS.wav'},
    {'name': 'resources/audio/IF/164_IF_B_T2T1_FS.wav', 'path': 'resources/audio/IF/164_IF_B_T2T1_FS.wav'},
    {'name': 'resources/audio/IF/046_IF_A_T2T2_IQ.wav', 'path': 'resources/audio/IF/046_IF_A_T2T2_IQ.wav'},
    {'name': 'resources/list2.csv', 'path': 'resources/list2.csv'},
    {'name': 'resources/audio/IF/248_IF_B_T4T3_FQ.wav', 'path': 'resources/audio/IF/248_IF_B_T4T3_FQ.wav'},
    {'name': 'resources/audio/IF/479_IF_D_T3T4_MQ.wav', 'path': 'resources/audio/IF/479_IF_D_T3T4_MQ.wav'},
    {'name': 'resources/audio/IF/337_IF_C_T3T3_WS.wav', 'path': 'resources/audio/IF/337_IF_C_T3T3_WS.wav'},
    {'name': 'resources/audio/IF/423_IF_D_T2T1_MQ.wav', 'path': 'resources/audio/IF/423_IF_D_T2T1_MQ.wav'},
    {'name': 'resources/audio/IF/197_IF_B_T3T1_WQ.wav', 'path': 'resources/audio/IF/197_IF_B_T3T1_WQ.wav'},
    {'name': 'resources/audio/IF/178_IF_B_T2T3_IS.wav', 'path': 'resources/audio/IF/178_IF_B_T2T3_IS.wav'},
    {'name': 'resources/audio/IF/186_IF_B_T2T4_IS.wav', 'path': 'resources/audio/IF/186_IF_B_T2T4_IS.wav'},
    {'name': 'resources/audio/IF/151_IF_B_T1T3_MQ.wav', 'path': 'resources/audio/IF/151_IF_B_T1T3_MQ.wav'},
    {'name': 'resources/audio/IF/431_IF_D_T2T2_MQ.wav', 'path': 'resources/audio/IF/431_IF_D_T2T2_MQ.wav'},
    {'name': 'resources/audio/IF/203_IF_B_T3T2_MS.wav', 'path': 'resources/audio/IF/203_IF_B_T3T2_MS.wav'},
    {'name': 'resources/audio/IF/483_IF_D_T4T1_MS.wav', 'path': 'resources/audio/IF/483_IF_D_T4T1_MS.wav'},
    {'name': 'resources/audio/IF/091_IF_A_T3T4_MS.wav', 'path': 'resources/audio/IF/091_IF_A_T3T4_MS.wav'},
    {'name': 'resources/audio/IF/471_IF_D_T3T3_MQ.wav', 'path': 'resources/audio/IF/471_IF_D_T3T3_MQ.wav'},
    {'name': 'resources/audio/IF/302_IF_C_T2T2_IQ.wav', 'path': 'resources/audio/IF/302_IF_C_T2T2_IQ.wav'},
    {'name': 'resources/audio/IF/163_IF_B_T2T1_MS.wav', 'path': 'resources/audio/IF/163_IF_B_T2T1_MS.wav'},
    {'name': 'resources/audio/IF/362_IF_C_T4T2_IS.wav', 'path': 'resources/audio/IF/362_IF_C_T4T2_IS.wav'},
    {'name': 'resources/audio/IF/172_IF_B_T2T2_FS.wav', 'path': 'resources/audio/IF/172_IF_B_T2T2_FS.wav'},
    {'name': 'resources/audio/IF/271_IF_C_T1T2_MQ.wav', 'path': 'resources/audio/IF/271_IF_C_T1T2_MQ.wav'},
    {'name': 'resources/audio/IF/313_IF_C_T2T4_WS.wav', 'path': 'resources/audio/IF/313_IF_C_T2T4_WS.wav'},
    {'name': 'resources/audio/IF/042_IF_A_T2T2_IS.wav', 'path': 'resources/audio/IF/042_IF_A_T2T2_IS.wav'},
    {'name': 'resources/audio/IF/126_IF_A_T4T4_IQ.wav', 'path': 'resources/audio/IF/126_IF_A_T4T4_IQ.wav'},
    {'name': 'resources/audio/IF/106_IF_A_T4T2_IS.wav', 'path': 'resources/audio/IF/106_IF_A_T4T2_IS.wav'},
    {'name': 'resources/audio/IF/118_IF_A_T4T3_IQ.wav', 'path': 'resources/audio/IF/118_IF_A_T4T3_IQ.wav'},
    {'name': 'resources/audio/IF/339_IF_C_T3T3_MS.wav', 'path': 'resources/audio/IF/339_IF_C_T3T3_MS.wav'},
    {'name': 'resources/audio/IF/327_IF_C_T3T1_MQ.wav', 'path': 'resources/audio/IF/327_IF_C_T3T1_MQ.wav'},
    {'name': 'resources/audio/IF/505_IF_D_T4T4_WS.wav', 'path': 'resources/audio/IF/505_IF_D_T4T4_WS.wav'},
    {'name': 'resources/audio/IF/159_IF_B_T1T4_MQ.wav', 'path': 'resources/audio/IF/159_IF_B_T1T4_MQ.wav'},
    {'name': 'resources/audio/IF/254_IF_B_T4T4_IQ.wav', 'path': 'resources/audio/IF/254_IF_B_T4T4_IQ.wav'},
    {'name': 'resources/audio/IF/059_IF_A_T2T4_MS.wav', 'path': 'resources/audio/IF/059_IF_A_T2T4_MS.wav'},
    {'name': 'resources/audio/IF/376_IF_C_T4T3_FQ.wav', 'path': 'resources/audio/IF/376_IF_C_T4T3_FQ.wav'},
    {'name': 'resources/audio/IF/461_IF_D_T3T2_WQ.wav', 'path': 'resources/audio/IF/461_IF_D_T3T2_WQ.wav'},
    {'name': 'resources/audio/IF/260_IF_C_T1T1_FS.wav', 'path': 'resources/audio/IF/260_IF_C_T1T1_FS.wav'},
    {'name': 'resources/audio/IF/240_IF_B_T4T2_FQ.wav', 'path': 'resources/audio/IF/240_IF_B_T4T2_FQ.wav'},
    {'name': 'resources/audio/IF/058_IF_A_T2T4_IS.wav', 'path': 'resources/audio/IF/058_IF_A_T2T4_IS.wav'},
    {'name': 'resources/audio/IF/017_IF_A_T1T3_WS.wav', 'path': 'resources/audio/IF/017_IF_A_T1T3_WS.wav'},
    {'name': 'resources/audio/IF/414_IF_D_T1T4_IQ.wav', 'path': 'resources/audio/IF/414_IF_D_T1T4_IQ.wav'},
    {'name': 'resources/audio/IF/367_IF_C_T4T2_MQ.wav', 'path': 'resources/audio/IF/367_IF_C_T4T2_MQ.wav'},
    {'name': 'resources/audio/IF/369_IF_C_T4T3_WS.wav', 'path': 'resources/audio/IF/369_IF_C_T4T3_WS.wav'},
    {'name': 'resources/audio/IF/096_IF_A_T3T4_FQ.wav', 'path': 'resources/audio/IF/096_IF_A_T3T4_FQ.wav'},
    {'name': 'resources/audio/IF/196_IF_B_T3T1_FS.wav', 'path': 'resources/audio/IF/196_IF_B_T3T1_FS.wav'},
    {'name': 'resources/audio/IF/334_IF_C_T3T2_IQ.wav', 'path': 'resources/audio/IF/334_IF_C_T3T2_IQ.wav'},
    {'name': 'resources/audio/IF/124_IF_A_T4T4_FS.wav', 'path': 'resources/audio/IF/124_IF_A_T4T4_FS.wav'},
    {'name': 'resources/audio/IF/211_IF_B_T3T3_MS.wav', 'path': 'resources/audio/IF/211_IF_B_T3T3_MS.wav'},
    {'name': 'resources/audio/IF/235_IF_B_T4T2_MS.wav', 'path': 'resources/audio/IF/235_IF_B_T4T2_MS.wav'},
    {'name': 'resources/audio/IF/326_IF_C_T3T1_IQ.wav', 'path': 'resources/audio/IF/326_IF_C_T3T1_IQ.wav'},
    {'name': 'resources/audio/IF/072_IF_A_T3T1_FQ.wav', 'path': 'resources/audio/IF/072_IF_A_T3T1_FQ.wav'},
    {'name': 'resources/audio/IF/134_IF_B_T1T1_IQ.wav', 'path': 'resources/audio/IF/134_IF_B_T1T1_IQ.wav'},
    {'name': 'resources/audio/IF/458_IF_D_T3T2_IS.wav', 'path': 'resources/audio/IF/458_IF_D_T3T2_IS.wav'},
    {'name': 'resources/audio/IF/036_IF_A_T2T1_FS.wav', 'path': 'resources/audio/IF/036_IF_A_T2T1_FS.wav'},
    {'name': 'resources/audio/IF/350_IF_C_T3T4_IQ.wav', 'path': 'resources/audio/IF/350_IF_C_T3T4_IQ.wav'},
    {'name': 'resources/audio/IF/233_IF_B_T4T2_WS.wav', 'path': 'resources/audio/IF/233_IF_B_T4T2_WS.wav'},
    {'name': 'resources/audio/IF/165_IF_B_T2T1_WQ.wav', 'path': 'resources/audio/IF/165_IF_B_T2T1_WQ.wav'},
    {'name': 'resources/audio/IF/161_IF_B_T2T1_WS.wav', 'path': 'resources/audio/IF/161_IF_B_T2T1_WS.wav'},
    {'name': 'resources/audio/IF/436_IF_D_T2T3_FS.wav', 'path': 'resources/audio/IF/436_IF_D_T2T3_FS.wav'},
    {'name': 'resources/audio/IF/183_IF_B_T2T3_MQ.wav', 'path': 'resources/audio/IF/183_IF_B_T2T3_MQ.wav'},
    {'name': 'resources/audio/IF/463_IF_D_T3T2_MQ.wav', 'path': 'resources/audio/IF/463_IF_D_T3T2_MQ.wav'},
    {'name': 'resources/audio/IF/053_IF_A_T2T3_WQ.wav', 'path': 'resources/audio/IF/053_IF_A_T2T3_WQ.wav'},
    {'name': 'resources/audio/IF/482_IF_D_T4T1_IS.wav', 'path': 'resources/audio/IF/482_IF_D_T4T1_IS.wav'},
    {'name': 'resources/audio/IF/177_IF_B_T2T3_WS.wav', 'path': 'resources/audio/IF/177_IF_B_T2T3_WS.wav'},
    {'name': 'resources/audio/IF/418_IF_D_T2T1_IS.wav', 'path': 'resources/audio/IF/418_IF_D_T2T1_IS.wav'},
    {'name': 'resources/audio/IF/157_IF_B_T1T4_WQ.wav', 'path': 'resources/audio/IF/157_IF_B_T1T4_WQ.wav'},
    {'name': 'resources/audio/IF/258_IF_C_T1T1_IS.wav', 'path': 'resources/audio/IF/258_IF_C_T1T1_IS.wav'},
    {'name': 'resources/audio/IF/223_IF_B_T3T4_MQ.wav', 'path': 'resources/audio/IF/223_IF_B_T3T4_MQ.wav'},
    {'name': 'resources/audio/IF/064_IF_A_T2T4_FQ.wav', 'path': 'resources/audio/IF/064_IF_A_T2T4_FQ.wav'},
    {'name': 'resources/audio/IF/338_IF_C_T3T3_IS.wav', 'path': 'resources/audio/IF/338_IF_C_T3T3_IS.wav'},
    {'name': 'resources/audio/IF/164_IF_B_T2T1_FS.wav', 'path': 'resources/audio/IF/164_IF_B_T2T1_FS.wav'},
    {'name': 'resources/audio/IF/048_IF_A_T2T2_FQ.wav', 'path': 'resources/audio/IF/048_IF_A_T2T2_FQ.wav'},
    {'name': 'resources/audio/IF/049_IF_A_T2T3_WS.wav', 'path': 'resources/audio/IF/049_IF_A_T2T3_WS.wav'},
    {'name': 'resources/audio/IF/460_IF_D_T3T2_FS.wav', 'path': 'resources/audio/IF/460_IF_D_T3T2_FS.wav'},
    {'name': 'resources/audio/IF/247_IF_B_T4T3_MQ.wav', 'path': 'resources/audio/IF/247_IF_B_T4T3_MQ.wav'},
    {'name': 'resources/audio/IF/045_IF_A_T2T2_WQ.wav', 'path': 'resources/audio/IF/045_IF_A_T2T2_WQ.wav'},
    {'name': 'resources/audio/IF/210_IF_B_T3T3_IS.wav', 'path': 'resources/audio/IF/210_IF_B_T3T3_IS.wav'},
    {'name': 'resources/audio/IF/442_IF_D_T2T4_IS.wav', 'path': 'resources/audio/IF/442_IF_D_T2T4_IS.wav'},
    {'name': 'resources/audio/IF/256_IF_B_T4T4_FQ.wav', 'path': 'resources/audio/IF/256_IF_B_T4T4_FQ.wav'},
    {'name': 'resources/audio/IF/428_IF_D_T2T2_FS.wav', 'path': 'resources/audio/IF/428_IF_D_T2T2_FS.wav'},
    {'name': 'resources/audio/IF/411_IF_D_T1T4_MS.wav', 'path': 'resources/audio/IF/411_IF_D_T1T4_MS.wav'},
    {'name': 'resources/audio/IF/359_IF_C_T4T1_MQ.wav', 'path': 'resources/audio/IF/359_IF_C_T4T1_MQ.wav'},
    {'name': 'resources/audio/IF/398_IF_D_T1T2_IQ.wav', 'path': 'resources/audio/IF/398_IF_D_T1T2_IQ.wav'},
    {'name': 'resources/audio/IF/314_IF_C_T2T4_IS.wav', 'path': 'resources/audio/IF/314_IF_C_T2T4_IS.wav'},
    {'name': 'resources/audio/IF/439_IF_D_T2T3_MQ.wav', 'path': 'resources/audio/IF/439_IF_D_T2T3_MQ.wav'},
    {'name': 'resources/audio/IF/139_IF_B_T1T2_MS.wav', 'path': 'resources/audio/IF/139_IF_B_T1T2_MS.wav'},
    {'name': 'resources/audio/IF/068_IF_A_T3T1_FS.wav', 'path': 'resources/audio/IF/068_IF_A_T3T1_FS.wav'},
    {'name': 'resources/audio/IF/501_IF_D_T4T3_WQ.wav', 'path': 'resources/audio/IF/501_IF_D_T4T3_WQ.wav'},
    {'name': 'resources/audio/IF/282_IF_C_T1T4_IS.wav', 'path': 'resources/audio/IF/282_IF_C_T1T4_IS.wav'},
    {'name': 'resources/audio/IF/494_IF_D_T4T2_IQ.wav', 'path': 'resources/audio/IF/494_IF_D_T4T2_IQ.wav'},
    {'name': 'resources/audio/IF/368_IF_C_T4T2_FQ.wav', 'path': 'resources/audio/IF/368_IF_C_T4T2_FQ.wav'},
    {'name': 'resources/audio/IF/187_IF_B_T2T4_MS.wav', 'path': 'resources/audio/IF/187_IF_B_T2T4_MS.wav'},
    {'name': 'resources/audio/IF/346_IF_C_T3T4_IS.wav', 'path': 'resources/audio/IF/346_IF_C_T3T4_IS.wav'},
    {'name': 'resources/audio/IF/402_IF_D_T1T3_IS.wav', 'path': 'resources/audio/IF/402_IF_D_T1T3_IS.wav'},
    {'name': 'resources/audio/IF/502_IF_D_T4T3_IQ.wav', 'path': 'resources/audio/IF/502_IF_D_T4T3_IQ.wav'},
    {'name': 'resources/audio/IF/474_IF_D_T3T4_IS.wav', 'path': 'resources/audio/IF/474_IF_D_T3T4_IS.wav'},
    {'name': 'resources/audio/IF/110_IF_A_T4T2_IQ.wav', 'path': 'resources/audio/IF/110_IF_A_T4T2_IQ.wav'},
    {'name': 'resources/audio/IF/135_IF_B_T1T1_MQ.wav', 'path': 'resources/audio/IF/135_IF_B_T1T1_MQ.wav'},
    {'name': 'resources/audio/IF/377_IF_C_T4T4_WS.wav', 'path': 'resources/audio/IF/377_IF_C_T4T4_WS.wav'},
    {'name': 'resources/audio/IF/511_IF_D_T4T4_MQ.wav', 'path': 'resources/audio/IF/511_IF_D_T4T4_MQ.wav'},
    {'name': 'resources/audio/IF/434_IF_D_T2T3_IS.wav', 'path': 'resources/audio/IF/434_IF_D_T2T3_IS.wav'},
    {'name': 'resources/audio/IF/243_IF_B_T4T3_MS.wav', 'path': 'resources/audio/IF/243_IF_B_T4T3_MS.wav'},
    {'name': 'resources/audio/IF/325_IF_C_T3T1_WQ.wav', 'path': 'resources/audio/IF/325_IF_C_T3T1_WQ.wav'},
    {'name': 'resources/audio/IF/152_IF_B_T1T3_FQ.wav', 'path': 'resources/audio/IF/152_IF_B_T1T3_FQ.wav'},
    {'name': 'resources/audio/IF/138_IF_B_T1T2_IS.wav', 'path': 'resources/audio/IF/138_IF_B_T1T2_IS.wav'},
    {'name': 'resources/audio/IF/318_IF_C_T2T4_IQ.wav', 'path': 'resources/audio/IF/318_IF_C_T2T4_IQ.wav'},
    {'name': 'resources/audio/IF/016_IF_A_T1T2_FQ.wav', 'path': 'resources/audio/IF/016_IF_A_T1T2_FQ.wav'},
    {'name': 'resources/audio/IF/115_IF_A_T4T3_MS.wav', 'path': 'resources/audio/IF/115_IF_A_T4T3_MS.wav'},
    {'name': 'resources/audio/IF/087_IF_A_T3T3_MQ.wav', 'path': 'resources/audio/IF/087_IF_A_T3T3_MQ.wav'},
    {'name': 'resources/audio/IF/274_IF_C_T1T3_IS.wav', 'path': 'resources/audio/IF/274_IF_C_T1T3_IS.wav'},
    {'name': 'resources/audio/IF/408_IF_D_T1T3_FQ.wav', 'path': 'resources/audio/IF/408_IF_D_T1T3_FQ.wav'},
    {'name': 'resources/audio/IF/295_IF_C_T2T1_MQ.wav', 'path': 'resources/audio/IF/295_IF_C_T2T1_MQ.wav'},
    {'name': 'resources/audio/IF/284_IF_C_T1T4_FS.wav', 'path': 'resources/audio/IF/284_IF_C_T1T4_FS.wav'},
    {'name': 'resources/audio/IF/237_IF_B_T4T2_WQ.wav', 'path': 'resources/audio/IF/237_IF_B_T4T2_WQ.wav'},
    {'name': 'resources/audio/IF/336_IF_C_T3T2_FQ.wav', 'path': 'resources/audio/IF/336_IF_C_T3T2_FQ.wav'},
    {'name': 'resources/audio/IF/426_IF_D_T2T2_IS.wav', 'path': 'resources/audio/IF/426_IF_D_T2T2_IS.wav'},
    {'name': 'resources/audio/IF/070_IF_A_T3T1_IQ.wav', 'path': 'resources/audio/IF/070_IF_A_T3T1_IQ.wav'},
    {'name': 'resources/audio/IF/477_IF_D_T3T4_WQ.wav', 'path': 'resources/audio/IF/477_IF_D_T3T4_WQ.wav'},
    {'name': 'resources/audio/IF/061_IF_A_T2T4_WQ.wav', 'path': 'resources/audio/IF/061_IF_A_T2T4_WQ.wav'},
    {'name': 'resources/audio/IF/169_IF_B_T2T2_WS.wav', 'path': 'resources/audio/IF/169_IF_B_T2T2_WS.wav'},
    {'name': 'resources/audio/IF/384_IF_C_T4T4_FQ.wav', 'path': 'resources/audio/IF/384_IF_C_T4T4_FQ.wav'},
    {'name': 'resources/audio/IF/450_IF_D_T3T1_IS.wav', 'path': 'resources/audio/IF/450_IF_D_T3T1_IS.wav'},
    {'name': 'resources/audio/IF/496_IF_D_T4T2_FQ.wav', 'path': 'resources/audio/IF/496_IF_D_T4T2_FQ.wav'},
    {'name': 'resources/audio/IF/394_IF_D_T1T2_IS.wav', 'path': 'resources/audio/IF/394_IF_D_T1T2_IS.wav'},
    {'name': 'resources/audio/IF/476_IF_D_T3T4_FS.wav', 'path': 'resources/audio/IF/476_IF_D_T3T4_FS.wav'},
    {'name': 'resources/audio/IF/148_IF_B_T1T3_FS.wav', 'path': 'resources/audio/IF/148_IF_B_T1T3_FS.wav'},
    {'name': 'resources/audio/IF/214_IF_B_T3T3_IQ.wav', 'path': 'resources/audio/IF/214_IF_B_T3T3_IQ.wav'},
    {'name': 'resources/audio/IF/195_IF_B_T3T1_MS.wav', 'path': 'resources/audio/IF/195_IF_B_T3T1_MS.wav'},
    {'name': 'resources/audio/IF/238_IF_B_T4T2_IQ.wav', 'path': 'resources/audio/IF/238_IF_B_T4T2_IQ.wav'},
    {'name': 'resources/audio/IF/226_IF_B_T4T1_IS.wav', 'path': 'resources/audio/IF/226_IF_B_T4T1_IS.wav'},
    {'name': 'resources/audio/IF/317_IF_C_T2T4_WQ.wav', 'path': 'resources/audio/IF/317_IF_C_T2T4_WQ.wav'},
    {'name': 'resources/audio/IF/345_IF_C_T3T4_WS.wav', 'path': 'resources/audio/IF/345_IF_C_T3T4_WS.wav'},
    {'name': 'resources/audio/IF/095_IF_A_T3T4_MQ.wav', 'path': 'resources/audio/IF/095_IF_A_T3T4_MQ.wav'},
    {'name': 'resources/audio/IF/204_IF_B_T3T2_FS.wav', 'path': 'resources/audio/IF/204_IF_B_T3T2_FS.wav'},
    {'name': 'resources/audio/IF/289_IF_C_T2T1_WS.wav', 'path': 'resources/audio/IF/289_IF_C_T2T1_WS.wav'},
    {'name': 'resources/audio/IF/145_IF_B_T1T3_WS.wav', 'path': 'resources/audio/IF/145_IF_B_T1T3_WS.wav'},
    {'name': 'resources/audio/IF/224_IF_B_T3T4_FQ.wav', 'path': 'resources/audio/IF/224_IF_B_T3T4_FQ.wav'},
    {'name': 'resources/audio/IF/047_IF_A_T2T2_MQ.wav', 'path': 'resources/audio/IF/047_IF_A_T2T2_MQ.wav'},
    {'name': 'resources/audio/IF/028_IF_A_T1T4_FS.wav', 'path': 'resources/audio/IF/028_IF_A_T1T4_FS.wav'},
    {'name': 'resources/audio/IF/131_IF_B_T1T1_MS.wav', 'path': 'resources/audio/IF/131_IF_B_T1T1_MS.wav'},
    {'name': 'resources/audio/IF/265_IF_C_T1T2_WS.wav', 'path': 'resources/audio/IF/265_IF_C_T1T2_WS.wav'},
    {'name': 'resources/audio/IF/381_IF_C_T4T4_WQ.wav', 'path': 'resources/audio/IF/381_IF_C_T4T4_WQ.wav'},
    {'name': 'resources/audio/IF/506_IF_D_T4T4_IS.wav', 'path': 'resources/audio/IF/506_IF_D_T4T4_IS.wav'},
    {'name': 'resources/audio/IF/021_IF_A_T1T3_WQ.wav', 'path': 'resources/audio/IF/021_IF_A_T1T3_WQ.wav'},
    {'name': 'resources/audio/IF/146_IF_B_T1T3_IS.wav', 'path': 'resources/audio/IF/146_IF_B_T1T3_IS.wav'},
    {'name': 'resources/audio/IF/120_IF_A_T4T3_FQ.wav', 'path': 'resources/audio/IF/120_IF_A_T4T3_FQ.wav'},
    {'name': 'resources/audio/IF/147_IF_B_T1T3_MS.wav', 'path': 'resources/audio/IF/147_IF_B_T1T3_MS.wav'},
    {'name': 'resources/audio/IF/380_IF_C_T4T4_FS.wav', 'path': 'resources/audio/IF/380_IF_C_T4T4_FS.wav'},
    {'name': 'resources/audio/IF/356_IF_C_T4T1_FS.wav', 'path': 'resources/audio/IF/356_IF_C_T4T1_FS.wav'},
    {'name': 'resources/audio/IF/080_IF_A_T3T2_FQ.wav', 'path': 'resources/audio/IF/080_IF_A_T3T2_FQ.wav'},
    {'name': 'resources/audio/IF/212_IF_B_T3T3_FS.wav', 'path': 'resources/audio/IF/212_IF_B_T3T3_FS.wav'},
    {'name': 'resources/audio/IF/094_IF_A_T3T4_IQ.wav', 'path': 'resources/audio/IF/094_IF_A_T3T4_IQ.wav'},
    {'name': 'resources/audio/IF/304_IF_C_T2T2_FQ.wav', 'path': 'resources/audio/IF/304_IF_C_T2T2_FQ.wav'},
    {'name': 'resources/audio/IF/387_IF_D_T1T1_MS.wav', 'path': 'resources/audio/IF/387_IF_D_T1T1_MS.wav'},
    {'name': 'resources/audio/IF/497_IF_D_T4T3_WS.wav', 'path': 'resources/audio/IF/497_IF_D_T4T3_WS.wav'},
    {'name': 'resources/audio/IF/358_IF_C_T4T1_IQ.wav', 'path': 'resources/audio/IF/358_IF_C_T4T1_IQ.wav'},
    {'name': 'resources/audio/IF/040_IF_A_T2T1_FQ.wav', 'path': 'resources/audio/IF/040_IF_A_T2T1_FQ.wav'},
    {'name': 'resources/audio/IF/467_IF_D_T3T3_MS.wav', 'path': 'resources/audio/IF/467_IF_D_T3T3_MS.wav'},
    {'name': 'resources/audio/IF/234_IF_B_T4T2_IS.wav', 'path': 'resources/audio/IF/234_IF_B_T4T2_IS.wav'},
    {'name': 'resources/audio/IF/430_IF_D_T2T2_IQ.wav', 'path': 'resources/audio/IF/430_IF_D_T2T2_IQ.wav'},
    {'name': 'resources/audio/IF/307_IF_C_T2T3_MS.wav', 'path': 'resources/audio/IF/307_IF_C_T2T3_MS.wav'},
    {'name': 'resources/audio/IF/472_IF_D_T3T3_FQ.wav', 'path': 'resources/audio/IF/472_IF_D_T3T3_FQ.wav'},
    {'name': 'resources/audio/IF/296_IF_C_T2T1_FQ.wav', 'path': 'resources/audio/IF/296_IF_C_T2T1_FQ.wav'},
    {'name': 'resources/audio/IF/390_IF_D_T1T1_IQ.wav', 'path': 'resources/audio/IF/390_IF_D_T1T1_IQ.wav'},
    {'name': 'resources/audio/IF/292_IF_C_T2T1_FS.wav', 'path': 'resources/audio/IF/292_IF_C_T2T1_FS.wav'},
    {'name': 'resources/audio/IF/215_IF_B_T3T3_MQ.wav', 'path': 'resources/audio/IF/215_IF_B_T3T3_MQ.wav'},
    {'name': 'resources/audio/IF/485_IF_D_T4T1_WQ.wav', 'path': 'resources/audio/IF/485_IF_D_T4T1_WQ.wav'},
    {'name': 'resources/audio/IF/429_IF_D_T2T2_WQ.wav', 'path': 'resources/audio/IF/429_IF_D_T2T2_WQ.wav'},
    {'name': 'resources/audio/IF/002_IF_A_T1T1_IS.wav', 'path': 'resources/audio/IF/002_IF_A_T1T1_IS.wav'},
    {'name': 'resources/audio/IF/405_IF_D_T1T3_WQ.wav', 'path': 'resources/audio/IF/405_IF_D_T1T3_WQ.wav'},
    {'name': 'resources/audio/IF/488_IF_D_T4T1_FQ.wav', 'path': 'resources/audio/IF/488_IF_D_T4T1_FQ.wav'},
    {'name': 'resources/audio/IF/213_IF_B_T3T3_WQ.wav', 'path': 'resources/audio/IF/213_IF_B_T3T3_WQ.wav'},
    {'name': 'resources/audio/IF/379_IF_C_T4T4_MS.wav', 'path': 'resources/audio/IF/379_IF_C_T4T4_MS.wav'},
    {'name': 'resources/audio/IF/008_IF_A_T1T1_FQ.wav', 'path': 'resources/audio/IF/008_IF_A_T1T1_FQ.wav'},
    {'name': 'resources/audio/IF/191_IF_B_T2T4_MQ.wav', 'path': 'resources/audio/IF/191_IF_B_T2T4_MQ.wav'},
    {'name': 'resources/audio/IF/276_IF_C_T1T3_FS.wav', 'path': 'resources/audio/IF/276_IF_C_T1T3_FS.wav'},
    {'name': 'resources/audio/IF/298_IF_C_T2T2_IS.wav', 'path': 'resources/audio/IF/298_IF_C_T2T2_IS.wav'},
    {'name': 'resources/audio/IF/199_IF_B_T3T1_MQ.wav', 'path': 'resources/audio/IF/199_IF_B_T3T1_MQ.wav'},
    {'name': 'resources/audio/IF/484_IF_D_T4T1_FS.wav', 'path': 'resources/audio/IF/484_IF_D_T4T1_FS.wav'},
    {'name': 'resources/audio/IF/232_IF_B_T4T1_FQ.wav', 'path': 'resources/audio/IF/232_IF_B_T4T1_FQ.wav'},
    {'name': 'resources/audio/IF/340_IF_C_T3T3_FS.wav', 'path': 'resources/audio/IF/340_IF_C_T3T3_FS.wav'},
    {'name': 'resources/audio/IF/438_IF_D_T2T3_IQ.wav', 'path': 'resources/audio/IF/438_IF_D_T2T3_IQ.wav'},
    {'name': 'resources/audio/IF/449_IF_D_T3T1_WS.wav', 'path': 'resources/audio/IF/449_IF_D_T3T1_WS.wav'},
    {'name': 'resources/audio/IF/069_IF_A_T3T1_WQ.wav', 'path': 'resources/audio/IF/069_IF_A_T3T1_WQ.wav'},
    {'name': 'resources/audio/IF/189_IF_B_T2T4_WQ.wav', 'path': 'resources/audio/IF/189_IF_B_T2T4_WQ.wav'},
    {'name': 'resources/audio/IF/354_IF_C_T4T1_IS.wav', 'path': 'resources/audio/IF/354_IF_C_T4T1_IS.wav'},
    {'name': 'resources/audio/IF/065_IF_A_T3T1_WS.wav', 'path': 'resources/audio/IF/065_IF_A_T3T1_WS.wav'},
    {'name': 'resources/audio/IF/495_IF_D_T4T2_MQ.wav', 'path': 'resources/audio/IF/495_IF_D_T4T2_MQ.wav'},
    {'name': 'resources/audio/IF/075_IF_A_T3T2_MS.wav', 'path': 'resources/audio/IF/075_IF_A_T3T2_MS.wav'},
    {'name': 'resources/audio/IF/108_IF_A_T4T2_FS.wav', 'path': 'resources/audio/IF/108_IF_A_T4T2_FS.wav'},
    {'name': 'resources/audio/IF/081_IF_A_T3T3_WS.wav', 'path': 'resources/audio/IF/081_IF_A_T3T3_WS.wav'},
    {'name': 'resources/audio/IF/221_IF_B_T3T4_WQ.wav', 'path': 'resources/audio/IF/221_IF_B_T3T4_WQ.wav'},
    {'name': 'resources/audio/IF/491_IF_D_T4T2_MS.wav', 'path': 'resources/audio/IF/491_IF_D_T4T2_MS.wav'},
    {'name': 'resources/audio/IF/056_IF_A_T2T3_FQ.wav', 'path': 'resources/audio/IF/056_IF_A_T2T3_FQ.wav'},
    {'name': 'resources/audio/IF/343_IF_C_T3T3_MQ.wav', 'path': 'resources/audio/IF/343_IF_C_T3T3_MQ.wav'},
    {'name': 'resources/audio/IF/259_IF_C_T1T1_MS.wav', 'path': 'resources/audio/IF/259_IF_C_T1T1_MS.wav'},
    {'name': 'resources/audio/IF/373_IF_C_T4T3_WQ.wav', 'path': 'resources/audio/IF/373_IF_C_T4T3_WQ.wav'},
    {'name': 'resources/audio/IF/378_IF_C_T4T4_IS.wav', 'path': 'resources/audio/IF/378_IF_C_T4T4_IS.wav'},
    {'name': 'resources/audio/IF/404_IF_D_T1T3_FS.wav', 'path': 'resources/audio/IF/404_IF_D_T1T3_FS.wav'},
    {'name': 'resources/audio/IF/297_IF_C_T2T2_WS.wav', 'path': 'resources/audio/IF/297_IF_C_T2T2_WS.wav'},
    {'name': 'resources/audio/IF/462_IF_D_T3T2_IQ.wav', 'path': 'resources/audio/IF/462_IF_D_T3T2_IQ.wav'},
    {'name': 'resources/audio/IF/062_IF_A_T2T4_IQ.wav', 'path': 'resources/audio/IF/062_IF_A_T2T4_IQ.wav'},
    {'name': 'resources/audio/IF/114_IF_A_T4T3_IS.wav', 'path': 'resources/audio/IF/114_IF_A_T4T3_IS.wav'},
    {'name': 'resources/audio/IF/035_IF_A_T2T1_MS.wav', 'path': 'resources/audio/IF/035_IF_A_T2T1_MS.wav'},
    {'name': 'resources/audio/IF/424_IF_D_T2T1_FQ.wav', 'path': 'resources/audio/IF/424_IF_D_T2T1_FQ.wav'},
    {'name': 'resources/audio/IF/174_IF_B_T2T2_IQ.wav', 'path': 'resources/audio/IF/174_IF_B_T2T2_IQ.wav'},
    {'name': 'resources/audio/IF/105_IF_A_T4T2_WS.wav', 'path': 'resources/audio/IF/105_IF_A_T4T2_WS.wav'},
    {'name': 'resources/audio/IF/251_IF_B_T4T4_MS.wav', 'path': 'resources/audio/IF/251_IF_B_T4T4_MS.wav'},
    {'name': 'resources/audio/IF/448_IF_D_T2T4_FQ.wav', 'path': 'resources/audio/IF/448_IF_D_T2T4_FQ.wav'},
    {'name': 'resources/audio/IF/121_IF_A_T4T4_WS.wav', 'path': 'resources/audio/IF/121_IF_A_T4T4_WS.wav'},
    {'name': 'resources/audio/IF/103_IF_A_T4T1_MQ.wav', 'path': 'resources/audio/IF/103_IF_A_T4T1_MQ.wav'},
    {'name': 'resources/audio/IF/218_IF_B_T3T4_IS.wav', 'path': 'resources/audio/IF/218_IF_B_T3T4_IS.wav'},
    {'name': 'resources/audio/IF/329_IF_C_T3T2_WS.wav', 'path': 'resources/audio/IF/329_IF_C_T3T2_WS.wav'},
    {'name': 'resources/audio/IF/253_IF_B_T4T4_WQ.wav', 'path': 'resources/audio/IF/253_IF_B_T4T4_WQ.wav'},
    {'name': 'resources/audio/IF/032_IF_A_T1T4_FQ.wav', 'path': 'resources/audio/IF/032_IF_A_T1T4_FQ.wav'},
    {'name': 'resources/audio/IF/029_IF_A_T1T4_WQ.wav', 'path': 'resources/audio/IF/029_IF_A_T1T4_WQ.wav'},
    {'name': 'resources/audio/IF/465_IF_D_T3T3_WS.wav', 'path': 'resources/audio/IF/465_IF_D_T3T3_WS.wav'},
    {'name': 'resources/audio/IF/301_IF_C_T2T2_WQ.wav', 'path': 'resources/audio/IF/301_IF_C_T2T2_WQ.wav'},
    {'name': 'resources/audio/IF/264_IF_C_T1T1_FQ.wav', 'path': 'resources/audio/IF/264_IF_C_T1T1_FQ.wav'},
    {'name': 'resources/audio/IF/388_IF_D_T1T1_FS.wav', 'path': 'resources/audio/IF/388_IF_D_T1T1_FS.wav'},
    {'name': 'resources/audio/IF/395_IF_D_T1T2_MS.wav', 'path': 'resources/audio/IF/395_IF_D_T1T2_MS.wav'},
    {'name': 'resources/audio/IF/320_IF_C_T2T4_FQ.wav', 'path': 'resources/audio/IF/320_IF_C_T2T4_FQ.wav'},
    {'name': 'resources/audio/IF/330_IF_C_T3T2_IS.wav', 'path': 'resources/audio/IF/330_IF_C_T3T2_IS.wav'},
    {'name': 'resources/audio/IF/349_IF_C_T3T4_WQ.wav', 'path': 'resources/audio/IF/349_IF_C_T3T4_WQ.wav'},
    {'name': 'resources/audio/IF/011_IF_A_T1T2_MS.wav', 'path': 'resources/audio/IF/011_IF_A_T1T2_MS.wav'},
    {'name': 'resources/audio/IF/102_IF_A_T4T1_IQ.wav', 'path': 'resources/audio/IF/102_IF_A_T4T1_IQ.wav'},
    {'name': 'resources/audio/IF/031_IF_A_T1T4_MQ.wav', 'path': 'resources/audio/IF/031_IF_A_T1T4_MQ.wav'},
    {'name': 'resources/audio/IF/117_IF_A_T4T3_WQ.wav', 'path': 'resources/audio/IF/117_IF_A_T4T3_WQ.wav'},
    {'name': 'resources/audio/IF/020_IF_A_T1T3_FS.wav', 'path': 'resources/audio/IF/020_IF_A_T1T3_FS.wav'},
    {'name': 'resources/audio/IF/303_IF_C_T2T2_MQ.wav', 'path': 'resources/audio/IF/303_IF_C_T2T2_MQ.wav'},
    {'name': 'resources/audio/IF/025_IF_A_T1T4_WS.wav', 'path': 'resources/audio/IF/025_IF_A_T1T4_WS.wav'},
    {'name': 'resources/audio/IF/453_IF_D_T3T1_WQ.wav', 'path': 'resources/audio/IF/453_IF_D_T3T1_WQ.wav'},
    {'name': 'resources/audio/IF/175_IF_B_T2T2_MQ.wav', 'path': 'resources/audio/IF/175_IF_B_T2T2_MQ.wav'},
    {'name': 'resources/audio/IF/083_IF_A_T3T3_MS.wav', 'path': 'resources/audio/IF/083_IF_A_T3T3_MS.wav'},
    {'name': 'resources/audio/IF/432_IF_D_T2T2_FQ.wav', 'path': 'resources/audio/IF/432_IF_D_T2T2_FQ.wav'},
    {'name': 'resources/audio/IF/230_IF_B_T4T1_IQ.wav', 'path': 'resources/audio/IF/230_IF_B_T4T1_IQ.wav'},
    {'name': 'resources/audio/IF/454_IF_D_T3T1_IQ.wav', 'path': 'resources/audio/IF/454_IF_D_T3T1_IQ.wav'},
    {'name': 'resources/audio/IF/409_IF_D_T1T4_WS.wav', 'path': 'resources/audio/IF/409_IF_D_T1T4_WS.wav'},
    {'name': 'resources/audio/IF/393_IF_D_T1T2_WS.wav', 'path': 'resources/audio/IF/393_IF_D_T1T2_WS.wav'},
    {'name': 'resources/audio/IF/052_IF_A_T2T3_FS.wav', 'path': 'resources/audio/IF/052_IF_A_T2T3_FS.wav'},
    {'name': 'resources/audio/IF/142_IF_B_T1T2_IQ.wav', 'path': 'resources/audio/IF/142_IF_B_T1T2_IQ.wav'},
    {'name': 'resources/audio/IF/090_IF_A_T3T4_IS.wav', 'path': 'resources/audio/IF/090_IF_A_T3T4_IS.wav'},
    {'name': 'resources/audio/IF/420_IF_D_T2T1_FS.wav', 'path': 'resources/audio/IF/420_IF_D_T2T1_FS.wav'},
    {'name': 'resources/audio/IF/310_IF_C_T2T3_IQ.wav', 'path': 'resources/audio/IF/310_IF_C_T2T3_IQ.wav'},
    {'name': 'resources/audio/IF/098_IF_A_T4T1_IS.wav', 'path': 'resources/audio/IF/098_IF_A_T4T1_IS.wav'},
    {'name': 'resources/audio/IF/023_IF_A_T1T3_MQ.wav', 'path': 'resources/audio/IF/023_IF_A_T1T3_MQ.wav'},
    {'name': 'resources/audio/IF/360_IF_C_T4T1_FQ.wav', 'path': 'resources/audio/IF/360_IF_C_T4T1_FQ.wav'},
    {'name': 'resources/audio/IF/370_IF_C_T4T3_IS.wav', 'path': 'resources/audio/IF/370_IF_C_T4T3_IS.wav'},
    {'name': 'resources/audio/IF/283_IF_C_T1T4_MS.wav', 'path': 'resources/audio/IF/283_IF_C_T1T4_MS.wav'},
    {'name': 'resources/audio/IF/038_IF_A_T2T1_IQ.wav', 'path': 'resources/audio/IF/038_IF_A_T2T1_IQ.wav'},
    {'name': 'resources/audio/IF/128_IF_A_T4T4_FQ.wav', 'path': 'resources/audio/IF/128_IF_A_T4T4_FQ.wav'},
    {'name': 'resources/audio/IF/466_IF_D_T3T3_IS.wav', 'path': 'resources/audio/IF/466_IF_D_T3T3_IS.wav'},
    {'name': 'resources/audio/IF/440_IF_D_T2T3_FQ.wav', 'path': 'resources/audio/IF/440_IF_D_T2T3_FQ.wav'},
    {'name': 'resources/audio/IF/323_IF_C_T3T1_MS.wav', 'path': 'resources/audio/IF/323_IF_C_T3T1_MS.wav'},
    {'name': 'resources/audio/IF/140_IF_B_T1T2_FS.wav', 'path': 'resources/audio/IF/140_IF_B_T1T2_FS.wav'},
    {'name': 'resources/audio/IF/116_IF_A_T4T3_FS.wav', 'path': 'resources/audio/IF/116_IF_A_T4T3_FS.wav'},
    {'name': 'resources/audio/IF/279_IF_C_T1T3_MQ.wav', 'path': 'resources/audio/IF/279_IF_C_T1T3_MQ.wav'},
    {'name': 'resources/audio/IF/141_IF_B_T1T2_WQ.wav', 'path': 'resources/audio/IF/141_IF_B_T1T2_WQ.wav'},
    {'name': 'resources/audio/IF/468_IF_D_T3T3_FS.wav', 'path': 'resources/audio/IF/468_IF_D_T3T3_FS.wav'},
    {'name': 'resources/audio/IF/076_IF_A_T3T2_FS.wav', 'path': 'resources/audio/IF/076_IF_A_T3T2_FS.wav'},
    {'name': 'resources/audio/IF/437_IF_D_T2T3_WQ.wav', 'path': 'resources/audio/IF/437_IF_D_T2T3_WQ.wav'},
    {'name': 'resources/audio/IF/280_IF_C_T1T3_FQ.wav', 'path': 'resources/audio/IF/280_IF_C_T1T3_FQ.wav'},
    {'name': 'resources/audio/IF/311_IF_C_T2T3_MQ.wav', 'path': 'resources/audio/IF/311_IF_C_T2T3_MQ.wav'},
    {'name': 'resources/audio/IF/312_IF_C_T2T3_FQ.wav', 'path': 'resources/audio/IF/312_IF_C_T2T3_FQ.wav'},
    {'name': 'resources/audio/IF/403_IF_D_T1T3_MS.wav', 'path': 'resources/audio/IF/403_IF_D_T1T3_MS.wav'},
    {'name': 'resources/audio/IF/396_IF_D_T1T2_FS.wav', 'path': 'resources/audio/IF/396_IF_D_T1T2_FS.wav'},
    {'name': 'resources/audio/IF/490_IF_D_T4T2_IS.wav', 'path': 'resources/audio/IF/490_IF_D_T4T2_IS.wav'},
    {'name': 'resources/audio/IF/512_IF_D_T4T4_FQ.wav', 'path': 'resources/audio/IF/512_IF_D_T4T4_FQ.wav'},
    {'name': 'resources/audio/IF/209_IF_B_T3T3_WS.wav', 'path': 'resources/audio/IF/209_IF_B_T3T3_WS.wav'},
    {'name': 'resources/audio/IF/181_IF_B_T2T3_WQ.wav', 'path': 'resources/audio/IF/181_IF_B_T2T3_WQ.wav'},
    {'name': 'resources/audio/IF/385_IF_D_T1T1_WS.wav', 'path': 'resources/audio/IF/385_IF_D_T1T1_WS.wav'},
    {'name': 'resources/audio/IF/015_IF_A_T1T2_MQ.wav', 'path': 'resources/audio/IF/015_IF_A_T1T2_MQ.wav'},
    {'name': 'resources/audio/IF/421_IF_D_T2T1_WQ.wav', 'path': 'resources/audio/IF/421_IF_D_T2T1_WQ.wav'},
    {'name': 'resources/audio/IF/267_IF_C_T1T2_MS.wav', 'path': 'resources/audio/IF/267_IF_C_T1T2_MS.wav'},
    {'name': 'resources/audio/IF/162_IF_B_T2T1_IS.wav', 'path': 'resources/audio/IF/162_IF_B_T2T1_IS.wav'},
    {'name': 'resources/audio/IF/086_IF_A_T3T3_IQ.wav', 'path': 'resources/audio/IF/086_IF_A_T3T3_IQ.wav'},
    {'name': 'resources/audio/IF/101_IF_A_T4T1_WQ.wav', 'path': 'resources/audio/IF/101_IF_A_T4T1_WQ.wav'},
    {'name': 'resources/audio/IF/281_IF_C_T1T4_WS.wav', 'path': 'resources/audio/IF/281_IF_C_T1T4_WS.wav'},
    {'name': 'resources/audio/IF/352_IF_C_T3T4_FQ.wav', 'path': 'resources/audio/IF/352_IF_C_T3T4_FQ.wav'},
    {'name': 'resources/audio/IF/085_IF_A_T3T3_WQ.wav', 'path': 'resources/audio/IF/085_IF_A_T3T3_WQ.wav'},
    {'name': 'resources/audio/IF/361_IF_C_T4T2_WS.wav', 'path': 'resources/audio/IF/361_IF_C_T4T2_WS.wav'},
    {'name': 'resources/audio/IF/143_IF_B_T1T2_MQ.wav', 'path': 'resources/audio/IF/143_IF_B_T1T2_MQ.wav'},
    {'name': 'resources/audio/IF/425_IF_D_T2T2_WS.wav', 'path': 'resources/audio/IF/425_IF_D_T2T2_WS.wav'},
    {'name': 'resources/audio/IF/242_IF_B_T4T3_IS.wav', 'path': 'resources/audio/IF/242_IF_B_T4T3_IS.wav'},
    {'name': 'resources/audio/IF/374_IF_C_T4T3_IQ.wav', 'path': 'resources/audio/IF/374_IF_C_T4T3_IQ.wav'},
    {'name': 'resources/audio/IF/268_IF_C_T1T2_FS.wav', 'path': 'resources/audio/IF/268_IF_C_T1T2_FS.wav'},
    {'name': 'resources/audio/IF/332_IF_C_T3T2_FS.wav', 'path': 'resources/audio/IF/332_IF_C_T3T2_FS.wav'},
    {'name': 'resources/audio/IF/492_IF_D_T4T2_FS.wav', 'path': 'resources/audio/IF/492_IF_D_T4T2_FS.wav'},
    {'name': 'resources/audio/IF/285_IF_C_T1T4_WQ.wav', 'path': 'resources/audio/IF/285_IF_C_T1T4_WQ.wav'},
    {'name': 'resources/audio/IF/290_IF_C_T2T1_IS.wav', 'path': 'resources/audio/IF/290_IF_C_T2T1_IS.wav'},
    {'name': 'resources/audio/IF/366_IF_C_T4T2_IQ.wav', 'path': 'resources/audio/IF/366_IF_C_T4T2_IQ.wav'},
    {'name': 'resources/audio/IF/364_IF_C_T4T2_FS.wav', 'path': 'resources/audio/IF/364_IF_C_T4T2_FS.wav'},
    {'name': 'resources/audio/IF/225_IF_B_T4T1_WS.wav', 'path': 'resources/audio/IF/225_IF_B_T4T1_WS.wav'},
    {'name': 'resources/audio/IF/012_IF_A_T1T2_FS.wav', 'path': 'resources/audio/IF/012_IF_A_T1T2_FS.wav'},
    {'name': 'resources/audio/IF/063_IF_A_T2T4_MQ.wav', 'path': 'resources/audio/IF/063_IF_A_T2T4_MQ.wav'},
    {'name': 'resources/audio/IF/406_IF_D_T1T3_IQ.wav', 'path': 'resources/audio/IF/406_IF_D_T1T3_IQ.wav'},
    {'name': 'resources/audio/IF/018_IF_A_T1T3_IS.wav', 'path': 'resources/audio/IF/018_IF_A_T1T3_IS.wav'},
    {'name': 'resources/audio/IF/272_IF_C_T1T2_FQ.wav', 'path': 'resources/audio/IF/272_IF_C_T1T2_FQ.wav'},
    {'name': 'resources/audio/IF/504_IF_D_T4T3_FQ.wav', 'path': 'resources/audio/IF/504_IF_D_T4T3_FQ.wav'},
    {'name': 'resources/audio/IF/452_IF_D_T3T1_FS.wav', 'path': 'resources/audio/IF/452_IF_D_T3T1_FS.wav'},
    {'name': 'resources/audio/IF/382_IF_C_T4T4_IQ.wav', 'path': 'resources/audio/IF/382_IF_C_T4T4_IQ.wav'},
    {'name': 'resources/audio/IF/039_IF_A_T2T1_MQ.wav', 'path': 'resources/audio/IF/039_IF_A_T2T1_MQ.wav'},
    {'name': 'resources/audio/IF/051_IF_A_T2T3_MS.wav', 'path': 'resources/audio/IF/051_IF_A_T2T3_MS.wav'},
    {'name': 'resources/audio/IF/241_IF_B_T4T3_WS.wav', 'path': 'resources/audio/IF/241_IF_B_T4T3_WS.wav'},
    {'name': 'resources/audio/IF/294_IF_C_T2T1_IQ.wav', 'path': 'resources/audio/IF/294_IF_C_T2T1_IQ.wav'},
    {'name': 'resources/audio/IF/050_IF_A_T2T3_IS.wav', 'path': 'resources/audio/IF/050_IF_A_T2T3_IS.wav'},
    {'name': 'resources/audio/IF/127_IF_A_T4T4_MQ.wav', 'path': 'resources/audio/IF/127_IF_A_T4T4_MQ.wav'},
    {'name': 'resources/audio/IF/082_IF_A_T3T3_IS.wav', 'path': 'resources/audio/IF/082_IF_A_T3T3_IS.wav'},
    {'name': 'resources/audio/IF/371_IF_C_T4T3_MS.wav', 'path': 'resources/audio/IF/371_IF_C_T4T3_MS.wav'},
    {'name': 'resources/audio/IF/391_IF_D_T1T1_MQ.wav', 'path': 'resources/audio/IF/391_IF_D_T1T1_MQ.wav'},
    {'name': 'resources/audio/IF/470_IF_D_T3T3_IQ.wav', 'path': 'resources/audio/IF/470_IF_D_T3T3_IQ.wav'},
    {'name': 'resources/audio/IF/451_IF_D_T3T1_MS.wav', 'path': 'resources/audio/IF/451_IF_D_T3T1_MS.wav'},
    {'name': 'resources/audio/IF/309_IF_C_T2T3_WQ.wav', 'path': 'resources/audio/IF/309_IF_C_T2T3_WQ.wav'},
    {'name': 'resources/audio/IF/291_IF_C_T2T1_MS.wav', 'path': 'resources/audio/IF/291_IF_C_T2T1_MS.wav'},
    {'name': 'resources/audio/IF/305_IF_C_T2T3_WS.wav', 'path': 'resources/audio/IF/305_IF_C_T2T3_WS.wav'},
    {'name': 'resources/audio/IF/416_IF_D_T1T4_FQ.wav', 'path': 'resources/audio/IF/416_IF_D_T1T4_FQ.wav'},
    {'name': 'resources/audio/IF/412_IF_D_T1T4_FS.wav', 'path': 'resources/audio/IF/412_IF_D_T1T4_FS.wav'},
    {'name': 'resources/audio/IF/185_IF_B_T2T4_WS.wav', 'path': 'resources/audio/IF/185_IF_B_T2T4_WS.wav'},
    {'name': 'resources/audio/IF/078_IF_A_T3T2_IQ.wav', 'path': 'resources/audio/IF/078_IF_A_T3T2_IQ.wav'},
    {'name': 'resources/audio/IF/261_IF_C_T1T1_WQ.wav', 'path': 'resources/audio/IF/261_IF_C_T1T1_WQ.wav'},
    {'name': 'resources/audio/IF/273_IF_C_T1T3_WS.wav', 'path': 'resources/audio/IF/273_IF_C_T1T3_WS.wav'},
    {'name': 'resources/audio/IF/231_IF_B_T4T1_MQ.wav', 'path': 'resources/audio/IF/231_IF_B_T4T1_MQ.wav'},
    {'name': 'resources/audio/IF/179_IF_B_T2T3_MS.wav', 'path': 'resources/audio/IF/179_IF_B_T2T3_MS.wav'},
    {'name': 'resources/audio/IF/014_IF_A_T1T2_IQ.wav', 'path': 'resources/audio/IF/014_IF_A_T1T2_IQ.wav'},
    {'name': 'resources/audio/IF/013_IF_A_T1T2_WQ.wav', 'path': 'resources/audio/IF/013_IF_A_T1T2_WQ.wav'},
    {'name': 'resources/audio/IF/372_IF_C_T4T3_FS.wav', 'path': 'resources/audio/IF/372_IF_C_T4T3_FS.wav'},
    {'name': 'resources/audio/IF/456_IF_D_T3T1_FQ.wav', 'path': 'resources/audio/IF/456_IF_D_T3T1_FQ.wav'},
    {'name': 'resources/audio/IF/217_IF_B_T3T4_WS.wav', 'path': 'resources/audio/IF/217_IF_B_T3T4_WS.wav'},
    {'name': 'resources/audio/IF/034_IF_A_T2T1_IS.wav', 'path': 'resources/audio/IF/034_IF_A_T2T1_IS.wav'},
    {'name': 'resources/audio/IF/383_IF_C_T4T4_MQ.wav', 'path': 'resources/audio/IF/383_IF_C_T4T4_MQ.wav'},
    {'name': 'resources/audio/IF/003_IF_A_T1T1_MS.wav', 'path': 'resources/audio/IF/003_IF_A_T1T1_MS.wav'},
    {'name': 'resources/audio/IF/500_IF_D_T4T3_FS.wav', 'path': 'resources/audio/IF/500_IF_D_T4T3_FS.wav'},
    {'name': 'resources/audio/IF/447_IF_D_T2T4_MQ.wav', 'path': 'resources/audio/IF/447_IF_D_T2T4_MQ.wav'},
    {'name': 'resources/audio/IF/306_IF_C_T2T3_IS.wav', 'path': 'resources/audio/IF/306_IF_C_T2T3_IS.wav'},
    {'name': 'resources/audio/IF/099_IF_A_T4T1_MS.wav', 'path': 'resources/audio/IF/099_IF_A_T4T1_MS.wav'},
    {'name': 'resources/audio/IF/044_IF_A_T2T2_FS.wav', 'path': 'resources/audio/IF/044_IF_A_T2T2_FS.wav'},
    {'name': 'resources/audio/IF/287_IF_C_T1T4_MQ.wav', 'path': 'resources/audio/IF/287_IF_C_T1T4_MQ.wav'},
    {'name': 'resources/audio/IF/257_IF_C_T1T1_WS.wav', 'path': 'resources/audio/IF/257_IF_C_T1T1_WS.wav'},
    {'name': 'resources/audio/IF/150_IF_B_T1T3_IQ.wav', 'path': 'resources/audio/IF/150_IF_B_T1T3_IQ.wav'},
    {'name': 'resources/audio/IF/275_IF_C_T1T3_MS.wav', 'path': 'resources/audio/IF/275_IF_C_T1T3_MS.wav'},
    {'name': 'resources/audio/IF/335_IF_C_T3T2_MQ.wav', 'path': 'resources/audio/IF/335_IF_C_T3T2_MQ.wav'},
    {'name': 'resources/audio/IF/286_IF_C_T1T4_IQ.wav', 'path': 'resources/audio/IF/286_IF_C_T1T4_IQ.wav'},
    {'name': 'resources/audio/IF/066_IF_A_T3T1_IS.wav', 'path': 'resources/audio/IF/066_IF_A_T3T1_IS.wav'},
    {'name': 'resources/audio/IF/400_IF_D_T1T2_FQ.wav', 'path': 'resources/audio/IF/400_IF_D_T1T2_FQ.wav'},
    {'name': 'resources/audio/IF/441_IF_D_T2T4_WS.wav', 'path': 'resources/audio/IF/441_IF_D_T2T4_WS.wav'},
    {'name': 'resources/audio/IF/149_IF_B_T1T3_WQ.wav', 'path': 'resources/audio/IF/149_IF_B_T1T3_WQ.wav'},
    {'name': 'resources/audio/IF/133_IF_B_T1T1_WQ.wav', 'path': 'resources/audio/IF/133_IF_B_T1T1_WQ.wav'},
    {'name': 'resources/audio/IF/005_IF_A_T1T1_WQ.wav', 'path': 'resources/audio/IF/005_IF_A_T1T1_WQ.wav'},
    {'name': 'resources/audio/IF/092_IF_A_T3T4_FS.wav', 'path': 'resources/audio/IF/092_IF_A_T3T4_FS.wav'},
    {'name': 'resources/audio/IF/410_IF_D_T1T4_IS.wav', 'path': 'resources/audio/IF/410_IF_D_T1T4_IS.wav'},
    {'name': 'resources/audio/IF/205_IF_B_T3T2_WQ.wav', 'path': 'resources/audio/IF/205_IF_B_T3T2_WQ.wav'},
    {'name': 'resources/audio/IF/293_IF_C_T2T1_WQ.wav', 'path': 'resources/audio/IF/293_IF_C_T2T1_WQ.wav'},
    {'name': 'resources/audio/IF/324_IF_C_T3T1_FS.wav', 'path': 'resources/audio/IF/324_IF_C_T3T1_FS.wav'},
    {'name': 'resources/audio/IF/397_IF_D_T1T2_WQ.wav', 'path': 'resources/audio/IF/397_IF_D_T1T2_WQ.wav'},
    {'name': 'resources/audio/IF/104_IF_A_T4T1_FQ.wav', 'path': 'resources/audio/IF/104_IF_A_T4T1_FQ.wav'},
    {'name': 'resources/audio/IF/125_IF_A_T4T4_WQ.wav', 'path': 'resources/audio/IF/125_IF_A_T4T4_WQ.wav'},
    {'name': 'resources/audio/IF/299_IF_C_T2T2_MS.wav', 'path': 'resources/audio/IF/299_IF_C_T2T2_MS.wav'},
    {'name': 'resources/audio/IF/245_IF_B_T4T3_WQ.wav', 'path': 'resources/audio/IF/245_IF_B_T4T3_WQ.wav'},
    {'name': 'resources/audio/IF/342_IF_C_T3T3_IQ.wav', 'path': 'resources/audio/IF/342_IF_C_T3T3_IQ.wav'},
    {'name': 'resources/audio/IF/455_IF_D_T3T1_MQ.wav', 'path': 'resources/audio/IF/455_IF_D_T3T1_MQ.wav'},
    {'name': 'resources/audio/IF/001_IF_A_T1T1_WS.wav', 'path': 'resources/audio/IF/001_IF_A_T1T1_WS.wav'},
    {'name': 'resources/audio/IF/200_IF_B_T3T1_FQ.wav', 'path': 'resources/audio/IF/200_IF_B_T3T1_FQ.wav'},
    {'name': 'resources/audio/IF/180_IF_B_T2T3_FS.wav', 'path': 'resources/audio/IF/180_IF_B_T2T3_FS.wav'},
    {'name': 'resources/audio/IF/027_IF_A_T1T4_MS.wav', 'path': 'resources/audio/IF/027_IF_A_T1T4_MS.wav'},
    {'name': 'resources/audio/IF/473_IF_D_T3T4_WS.wav', 'path': 'resources/audio/IF/473_IF_D_T3T4_WS.wav'},
    {'name': 'resources/audio/IF/478_IF_D_T3T4_IQ.wav', 'path': 'resources/audio/IF/478_IF_D_T3T4_IQ.wav'},
    {'name': 'resources/audio/IF/347_IF_C_T3T4_MS.wav', 'path': 'resources/audio/IF/347_IF_C_T3T4_MS.wav'},
    {'name': 'resources/audio/IF/074_IF_A_T3T2_IS.wav', 'path': 'resources/audio/IF/074_IF_A_T3T2_IS.wav'},
    {'name': 'resources/audio/IF/137_IF_B_T1T2_WS.wav', 'path': 'resources/audio/IF/137_IF_B_T1T2_WS.wav'},
    {'name': 'resources/audio/IF/198_IF_B_T3T1_IQ.wav', 'path': 'resources/audio/IF/198_IF_B_T3T1_IQ.wav'},
    {'name': 'resources/audio/IF/167_IF_B_T2T1_MQ.wav', 'path': 'resources/audio/IF/167_IF_B_T2T1_MQ.wav'},
    {'name': 'resources/audio/IF/208_IF_B_T3T2_FQ.wav', 'path': 'resources/audio/IF/208_IF_B_T3T2_FQ.wav'},
    {'name': 'resources/audio/IF/363_IF_C_T4T2_MS.wav', 'path': 'resources/audio/IF/363_IF_C_T4T2_MS.wav'},
    {'name': 'resources/audio/IF/041_IF_A_T2T2_WS.wav', 'path': 'resources/audio/IF/041_IF_A_T2T2_WS.wav'},
    {'name': 'resources/audio/IF/508_IF_D_T4T4_FS.wav', 'path': 'resources/audio/IF/508_IF_D_T4T4_FS.wav'},
    {'name': 'resources/audio/IF/269_IF_C_T1T2_WQ.wav', 'path': 'resources/audio/IF/269_IF_C_T1T2_WQ.wav'},
    {'name': 'resources/audio/IF/202_IF_B_T3T2_IS.wav', 'path': 'resources/audio/IF/202_IF_B_T3T2_IS.wav'},
    {'name': 'resources/audio/IF/249_IF_B_T4T4_WS.wav', 'path': 'resources/audio/IF/249_IF_B_T4T4_WS.wav'},
    {'name': 'resources/audio/IF/389_IF_D_T1T1_WQ.wav', 'path': 'resources/audio/IF/389_IF_D_T1T1_WQ.wav'},
    {'name': 'resources/audio/IF/206_IF_B_T3T2_IQ.wav', 'path': 'resources/audio/IF/206_IF_B_T3T2_IQ.wav'},
    {'name': 'resources/audio/IF/236_IF_B_T4T2_FS.wav', 'path': 'resources/audio/IF/236_IF_B_T4T2_FS.wav'},
    {'name': 'resources/audio/IF/344_IF_C_T3T3_FQ.wav', 'path': 'resources/audio/IF/344_IF_C_T3T3_FQ.wav'},
    {'name': 'resources/audio/IF/182_IF_B_T2T3_IQ.wav', 'path': 'resources/audio/IF/182_IF_B_T2T3_IQ.wav'},
    {'name': 'resources/audio/IF/445_IF_D_T2T4_WQ.wav', 'path': 'resources/audio/IF/445_IF_D_T2T4_WQ.wav'},
    {'name': 'resources/audio/IF/321_IF_C_T3T1_WS.wav', 'path': 'resources/audio/IF/321_IF_C_T3T1_WS.wav'},
    {'name': 'resources/audio/IF/375_IF_C_T4T3_MQ.wav', 'path': 'resources/audio/IF/375_IF_C_T4T3_MQ.wav'},
    {'name': 'resources/audio/IF/351_IF_C_T3T4_MQ.wav', 'path': 'resources/audio/IF/351_IF_C_T3T4_MQ.wav'},
    {'name': 'resources/audio/IF/401_IF_D_T1T3_WS.wav', 'path': 'resources/audio/IF/401_IF_D_T1T3_WS.wav'},
    {'name': 'resources/audio/IF/386_IF_D_T1T1_IS.wav', 'path': 'resources/audio/IF/386_IF_D_T1T1_IS.wav'},
    {'name': 'resources/audio/IF/043_IF_A_T2T2_MS.wav', 'path': 'resources/audio/IF/043_IF_A_T2T2_MS.wav'},
    {'name': 'resources/audio/IF/033_IF_A_T2T1_WS.wav', 'path': 'resources/audio/IF/033_IF_A_T2T1_WS.wav'},
    {'name': 'resources/audio/IF/481_IF_D_T4T1_WS.wav', 'path': 'resources/audio/IF/481_IF_D_T4T1_WS.wav'},
    {'name': 'resources/audio/IF/407_IF_D_T1T3_MQ.wav', 'path': 'resources/audio/IF/407_IF_D_T1T3_MQ.wav'},
    {'name': 'resources/audio/IF/288_IF_C_T1T4_FQ.wav', 'path': 'resources/audio/IF/288_IF_C_T1T4_FQ.wav'},
    {'name': 'resources/audio/IF/156_IF_B_T1T4_FS.wav', 'path': 'resources/audio/IF/156_IF_B_T1T4_FS.wav'},
    {'name': 'resources/audio/IF/192_IF_B_T2T4_FQ.wav', 'path': 'resources/audio/IF/192_IF_B_T2T4_FQ.wav'},
    {'name': 'resources/audio/IF/315_IF_C_T2T4_MS.wav', 'path': 'resources/audio/IF/315_IF_C_T2T4_MS.wav'},
    {'name': 'resources/audio/IF/119_IF_A_T4T3_MQ.wav', 'path': 'resources/audio/IF/119_IF_A_T4T3_MQ.wav'},
    {'name': 'resources/audio/IF/433_IF_D_T2T3_WS.wav', 'path': 'resources/audio/IF/433_IF_D_T2T3_WS.wav'},
    {'name': 'resources/audio/IF/222_IF_B_T3T4_IQ.wav', 'path': 'resources/audio/IF/222_IF_B_T3T4_IQ.wav'},
    {'name': 'resources/audio/IF/266_IF_C_T1T2_IS.wav', 'path': 'resources/audio/IF/266_IF_C_T1T2_IS.wav'},
    {'name': 'resources/audio/IF/067_IF_A_T3T1_MS.wav', 'path': 'resources/audio/IF/067_IF_A_T3T1_MS.wav'},
    {'name': 'resources/audio/IF/046_IF_A_T2T2_IQ.wav', 'path': 'resources/audio/IF/046_IF_A_T2T2_IQ.wav'},
    {'name': 'resources/audio/IF/399_IF_D_T1T2_MQ.wav', 'path': 'resources/audio/IF/399_IF_D_T1T2_MQ.wav'},
    {'name': 'resources/audio/IF/079_IF_A_T3T2_MQ.wav', 'path': 'resources/audio/IF/079_IF_A_T3T2_MQ.wav'},
    {'name': 'resources/audio/IF/009_IF_A_T1T2_WS.wav', 'path': 'resources/audio/IF/009_IF_A_T1T2_WS.wav'},
    {'name': 'resources/audio/IF/160_IF_B_T1T4_FQ.wav', 'path': 'resources/audio/IF/160_IF_B_T1T4_FQ.wav'},
    {'name': 'resources/audio/IF/487_IF_D_T4T1_MQ.wav', 'path': 'resources/audio/IF/487_IF_D_T4T1_MQ.wav'},
    {'name': 'resources/audio/IF/333_IF_C_T3T2_WQ.wav', 'path': 'resources/audio/IF/333_IF_C_T3T2_WQ.wav'},
    {'name': 'resources/audio/IF/004_IF_A_T1T1_FS.wav', 'path': 'resources/audio/IF/004_IF_A_T1T1_FS.wav'},
    {'name': 'resources/audio/IF/244_IF_B_T4T3_FS.wav', 'path': 'resources/audio/IF/244_IF_B_T4T3_FS.wav'},
    {'name': 'resources/audio/IF/278_IF_C_T1T3_IQ.wav', 'path': 'resources/audio/IF/278_IF_C_T1T3_IQ.wav'},
    {'name': 'resources/audio/IF/158_IF_B_T1T4_IQ.wav', 'path': 'resources/audio/IF/158_IF_B_T1T4_IQ.wav'},
    {'name': 'resources/audio/IF/166_IF_B_T2T1_IQ.wav', 'path': 'resources/audio/IF/166_IF_B_T2T1_IQ.wav'},
    {'name': 'resources/audio/IF/507_IF_D_T4T4_MS.wav', 'path': 'resources/audio/IF/507_IF_D_T4T4_MS.wav'},
    {'name': 'resources/audio/IF/357_IF_C_T4T1_WQ.wav', 'path': 'resources/audio/IF/357_IF_C_T4T1_WQ.wav'},
    {'name': 'resources/audio/IF/480_IF_D_T3T4_FQ.wav', 'path': 'resources/audio/IF/480_IF_D_T3T4_FQ.wav'},
    {'name': 'resources/audio/IF/201_IF_B_T3T2_WS.wav', 'path': 'resources/audio/IF/201_IF_B_T3T2_WS.wav'},
    {'name': 'resources/audio/IF/088_IF_A_T3T3_FQ.wav', 'path': 'resources/audio/IF/088_IF_A_T3T3_FQ.wav'},
    {'name': 'resources/audio/IF/171_IF_B_T2T2_MS.wav', 'path': 'resources/audio/IF/171_IF_B_T2T2_MS.wav'},
    {'name': 'resources/audio/IF/413_IF_D_T1T4_WQ.wav', 'path': 'resources/audio/IF/413_IF_D_T1T4_WQ.wav'},
    {'name': 'resources/audio/IF/188_IF_B_T2T4_FS.wav', 'path': 'resources/audio/IF/188_IF_B_T2T4_FS.wav'},
    {'name': 'resources/audio/IF/132_IF_B_T1T1_FS.wav', 'path': 'resources/audio/IF/132_IF_B_T1T1_FS.wav'},
    {'name': 'resources/audio/IF/168_IF_B_T2T1_FQ.wav', 'path': 'resources/audio/IF/168_IF_B_T2T1_FQ.wav'},
    {'name': 'resources/audio/IF/055_IF_A_T2T3_MQ.wav', 'path': 'resources/audio/IF/055_IF_A_T2T3_MQ.wav'},
    {'name': 'resources/audio/IF/100_IF_A_T4T1_FS.wav', 'path': 'resources/audio/IF/100_IF_A_T4T1_FS.wav'},
    {'name': 'resources/audio/IF/250_IF_B_T4T4_IS.wav', 'path': 'resources/audio/IF/250_IF_B_T4T4_IS.wav'},
    {'name': 'resources/audio/IF/392_IF_D_T1T1_FQ.wav', 'path': 'resources/audio/IF/392_IF_D_T1T1_FQ.wav'},
    {'name': 'resources/audio/IF/077_IF_A_T3T2_WQ.wav', 'path': 'resources/audio/IF/077_IF_A_T3T2_WQ.wav'},
    {'name': 'resources/audio/IF/207_IF_B_T3T2_MQ.wav', 'path': 'resources/audio/IF/207_IF_B_T3T2_MQ.wav'},
    {'name': 'resources/audio/IF/419_IF_D_T2T1_MS.wav', 'path': 'resources/audio/IF/419_IF_D_T2T1_MS.wav'},
    {'name': 'resources/audio/IF/255_IF_B_T4T4_MQ.wav', 'path': 'resources/audio/IF/255_IF_B_T4T4_MQ.wav'},
    {'name': 'resources/audio/IF/084_IF_A_T3T3_FS.wav', 'path': 'resources/audio/IF/084_IF_A_T3T3_FS.wav'},
    {'name': 'resources/audio/IF/176_IF_B_T2T2_FQ.wav', 'path': 'resources/audio/IF/176_IF_B_T2T2_FQ.wav'},
    {'name': 'resources/audio/IF/348_IF_C_T3T4_FS.wav', 'path': 'resources/audio/IF/348_IF_C_T3T4_FS.wav'},
    {'name': 'resources/audio/IF/129_IF_B_T1T1_WS.wav', 'path': 'resources/audio/IF/129_IF_B_T1T1_WS.wav'},
    {'name': 'resources/audio/IF/219_IF_B_T3T4_MS.wav', 'path': 'resources/audio/IF/219_IF_B_T3T4_MS.wav'},
    {'name': 'resources/audio/IF/263_IF_C_T1T1_MQ.wav', 'path': 'resources/audio/IF/263_IF_C_T1T1_MQ.wav'},
    {'name': 'resources/audio/IF/300_IF_C_T2T2_FS.wav', 'path': 'resources/audio/IF/300_IF_C_T2T2_FS.wav'},
    {'name': 'resources/audio/IF/509_IF_D_T4T4_WQ.wav', 'path': 'resources/audio/IF/509_IF_D_T4T4_WQ.wav'},
    {'name': 'resources/audio/IF/503_IF_D_T4T3_MQ.wav', 'path': 'resources/audio/IF/503_IF_D_T4T3_MQ.wav'},
    {'name': 'resources/audio/IF/193_IF_B_T3T1_WS.wav', 'path': 'resources/audio/IF/193_IF_B_T3T1_WS.wav'},
    {'name': 'resources/audio/IF/510_IF_D_T4T4_IQ.wav', 'path': 'resources/audio/IF/510_IF_D_T4T4_IQ.wav'},
    {'name': 'resources/audio/IF/459_IF_D_T3T2_MS.wav', 'path': 'resources/audio/IF/459_IF_D_T3T2_MS.wav'},
    {'name': 'resources/audio/IF/415_IF_D_T1T4_MQ.wav', 'path': 'resources/audio/IF/415_IF_D_T1T4_MQ.wav'},
    {'name': 'resources/audio/IF/130_IF_B_T1T1_IS.wav', 'path': 'resources/audio/IF/130_IF_B_T1T1_IS.wav'},
    {'name': 'resources/audio/IF/316_IF_C_T2T4_FS.wav', 'path': 'resources/audio/IF/316_IF_C_T2T4_FS.wav'},
    {'name': 'resources/audio/IF/469_IF_D_T3T3_WQ.wav', 'path': 'resources/audio/IF/469_IF_D_T3T3_WQ.wav'},
    {'name': 'resources/audio/IF/073_IF_A_T3T2_WS.wav', 'path': 'resources/audio/IF/073_IF_A_T3T2_WS.wav'},
    {'name': 'resources/audio/IF/216_IF_B_T3T3_FQ.wav', 'path': 'resources/audio/IF/216_IF_B_T3T3_FQ.wav'},
    {'name': 'resources/audio/IF/107_IF_A_T4T2_MS.wav', 'path': 'resources/audio/IF/107_IF_A_T4T2_MS.wav'},
    {'name': 'resources/audio/IF/153_IF_B_T1T4_WS.wav', 'path': 'resources/audio/IF/153_IF_B_T1T4_WS.wav'},
    {'name': 'resources/audio/IF/475_IF_D_T3T4_MS.wav', 'path': 'resources/audio/IF/475_IF_D_T3T4_MS.wav'},
    {'name': 'resources/audio/IF/227_IF_B_T4T1_MS.wav', 'path': 'resources/audio/IF/227_IF_B_T4T1_MS.wav'},
    {'name': 'resources/audio/IF/457_IF_D_T3T2_WS.wav', 'path': 'resources/audio/IF/457_IF_D_T3T2_WS.wav'},
    {'name': 'resources/audio/IF/486_IF_D_T4T1_IQ.wav', 'path': 'resources/audio/IF/486_IF_D_T4T1_IQ.wav'},
    {'name': 'resources/audio/IF/136_IF_B_T1T1_FQ.wav', 'path': 'resources/audio/IF/136_IF_B_T1T1_FQ.wav'},
    {'name': 'resources/audio/IF/331_IF_C_T3T2_MS.wav', 'path': 'resources/audio/IF/331_IF_C_T3T2_MS.wav'},
    {'name': 'resources/audio/IF/010_IF_A_T1T2_IS.wav', 'path': 'resources/audio/IF/010_IF_A_T1T2_IS.wav'},
    {'name': 'resources/audio/IF/071_IF_A_T3T1_MQ.wav', 'path': 'resources/audio/IF/071_IF_A_T3T1_MQ.wav'},
    {'name': 'resources/audio/IF/144_IF_B_T1T2_FQ.wav', 'path': 'resources/audio/IF/144_IF_B_T1T2_FQ.wav'},
    {'name': 'resources/audio/IF/499_IF_D_T4T3_MS.wav', 'path': 'resources/audio/IF/499_IF_D_T4T3_MS.wav'},
    {'name': 'resources/audio/IF/229_IF_B_T4T1_WQ.wav', 'path': 'resources/audio/IF/229_IF_B_T4T1_WQ.wav'},
    {'name': 'resources/audio/IF/493_IF_D_T4T2_WQ.wav', 'path': 'resources/audio/IF/493_IF_D_T4T2_WQ.wav'},
    {'name': 'resources/audio/IF/417_IF_D_T2T1_WS.wav', 'path': 'resources/audio/IF/417_IF_D_T2T1_WS.wav'},
    {'name': 'resources/audio/IF/322_IF_C_T3T1_IS.wav', 'path': 'resources/audio/IF/322_IF_C_T3T1_IS.wav'},
    {'name': 'resources/audio/IF/328_IF_C_T3T1_FQ.wav', 'path': 'resources/audio/IF/328_IF_C_T3T1_FQ.wav'},
    {'name': 'resources/audio/IF/252_IF_B_T4T4_FS.wav', 'path': 'resources/audio/IF/252_IF_B_T4T4_FS.wav'},
    {'name': 'resources/audio/IF/228_IF_B_T4T1_FS.wav', 'path': 'resources/audio/IF/228_IF_B_T4T1_FS.wav'},
    {'name': 'resources/audio/IF/173_IF_B_T2T2_WQ.wav', 'path': 'resources/audio/IF/173_IF_B_T2T2_WQ.wav'},
    {'name': 'resources/audio/IF/246_IF_B_T4T3_IQ.wav', 'path': 'resources/audio/IF/246_IF_B_T4T3_IQ.wav'},
    {'name': 'resources/audio/IF/112_IF_A_T4T2_FQ.wav', 'path': 'resources/audio/IF/112_IF_A_T4T2_FQ.wav'},
    {'name': 'resources/audio/IF/220_IF_B_T3T4_FS.wav', 'path': 'resources/audio/IF/220_IF_B_T3T4_FS.wav'},
    {'name': 'resources/audio/IF/111_IF_A_T4T2_MQ.wav', 'path': 'resources/audio/IF/111_IF_A_T4T2_MQ.wav'},
    {'name': 'resources/audio/IF/262_IF_C_T1T1_IQ.wav', 'path': 'resources/audio/IF/262_IF_C_T1T1_IQ.wav'},
    {'name': 'resources/audio/IF/006_IF_A_T1T1_IQ.wav', 'path': 'resources/audio/IF/006_IF_A_T1T1_IQ.wav'},
    {'name': 'resources/audio/IF/122_IF_A_T4T4_IS.wav', 'path': 'resources/audio/IF/122_IF_A_T4T4_IS.wav'},
    {'name': 'resources/audio/IF/446_IF_D_T2T4_IQ.wav', 'path': 'resources/audio/IF/446_IF_D_T2T4_IQ.wav'},
    {'name': 'resources/audio/IF/365_IF_C_T4T2_WQ.wav', 'path': 'resources/audio/IF/365_IF_C_T4T2_WQ.wav'},
    {'name': 'resources/audio/IF/355_IF_C_T4T1_MS.wav', 'path': 'resources/audio/IF/355_IF_C_T4T1_MS.wav'},
    {'name': 'resources/audio/IF/184_IF_B_T2T3_FQ.wav', 'path': 'resources/audio/IF/184_IF_B_T2T3_FQ.wav'},
    {'name': 'resources/audio/IF/277_IF_C_T1T3_WQ.wav', 'path': 'resources/audio/IF/277_IF_C_T1T3_WQ.wav'},
    {'name': 'resources/audio/IF/089_IF_A_T3T4_WS.wav', 'path': 'resources/audio/IF/089_IF_A_T3T4_WS.wav'},
    {'name': 'resources/audio/IF/007_IF_A_T1T1_MQ.wav', 'path': 'resources/audio/IF/007_IF_A_T1T1_MQ.wav'},
    {'name': 'resources/audio/IF/170_IF_B_T2T2_IS.wav', 'path': 'resources/audio/IF/170_IF_B_T2T2_IS.wav'},
    {'name': 'resources/audio/IF/464_IF_D_T3T2_FQ.wav', 'path': 'resources/audio/IF/464_IF_D_T3T2_FQ.wav'},
    {'name': 'resources/audio/IF/113_IF_A_T4T3_WS.wav', 'path': 'resources/audio/IF/113_IF_A_T4T3_WS.wav'},
    {'name': 'resources/audio/IF/353_IF_C_T4T1_WS.wav', 'path': 'resources/audio/IF/353_IF_C_T4T1_WS.wav'},
    {'name': 'resources/audio/IF/190_IF_B_T2T4_IQ.wav', 'path': 'resources/audio/IF/190_IF_B_T2T4_IQ.wav'},
    {'name': 'resources/audio/IF/026_IF_A_T1T4_IS.wav', 'path': 'resources/audio/IF/026_IF_A_T1T4_IS.wav'},
    {'name': 'resources/audio/IF/097_IF_A_T4T1_WS.wav', 'path': 'resources/audio/IF/097_IF_A_T4T1_WS.wav'},
    {'name': 'resources/audio/IF/239_IF_B_T4T2_MQ.wav', 'path': 'resources/audio/IF/239_IF_B_T4T2_MQ.wav'},
    {'name': 'resources/audio/IF/270_IF_C_T1T2_IQ.wav', 'path': 'resources/audio/IF/270_IF_C_T1T2_IQ.wav'},
    {'name': 'resources/audio/IF/498_IF_D_T4T3_IS.wav', 'path': 'resources/audio/IF/498_IF_D_T4T3_IS.wav'},
    {'name': 'resources/audio/IF/444_IF_D_T2T4_FS.wav', 'path': 'resources/audio/IF/444_IF_D_T2T4_FS.wav'},
    {'name': 'resources/audio/IF/060_IF_A_T2T4_FS.wav', 'path': 'resources/audio/IF/060_IF_A_T2T4_FS.wav'},
    {'name': 'resources/audio/IF/109_IF_A_T4T2_WQ.wav', 'path': 'resources/audio/IF/109_IF_A_T4T2_WQ.wav'},
    {'name': 'resources/audio/IF/024_IF_A_T1T3_FQ.wav', 'path': 'resources/audio/IF/024_IF_A_T1T3_FQ.wav'},
    {'name': 'resources/audio/IF/422_IF_D_T2T1_IQ.wav', 'path': 'resources/audio/IF/422_IF_D_T2T1_IQ.wav'},
    {'name': 'resources/audio/IF/155_IF_B_T1T4_MS.wav', 'path': 'resources/audio/IF/155_IF_B_T1T4_MS.wav'},
    {'name': 'resources/audio/IF/427_IF_D_T2T2_MS.wav', 'path': 'resources/audio/IF/427_IF_D_T2T2_MS.wav'},
    {'name': 'resources/audio/IF/037_IF_A_T2T1_WQ.wav', 'path': 'resources/audio/IF/037_IF_A_T2T1_WQ.wav'},
    {'name': 'resources/audio/IF/194_IF_B_T3T1_IS.wav', 'path': 'resources/audio/IF/194_IF_B_T3T1_IS.wav'},
    {'name': 'resources/audio/IF/341_IF_C_T3T3_WQ.wav', 'path': 'resources/audio/IF/341_IF_C_T3T3_WQ.wav'},
    {'name': 'resources/audio/IF/022_IF_A_T1T3_IQ.wav', 'path': 'resources/audio/IF/022_IF_A_T1T3_IQ.wav'},
    {'name': 'resources/audio/IF/019_IF_A_T1T3_MS.wav', 'path': 'resources/audio/IF/019_IF_A_T1T3_MS.wav'},
    {'name': 'resources/audio/IF/443_IF_D_T2T4_MS.wav', 'path': 'resources/audio/IF/443_IF_D_T2T4_MS.wav'},
    {'name': 'resources/audio/IF/057_IF_A_T2T4_WS.wav', 'path': 'resources/audio/IF/057_IF_A_T2T4_WS.wav'},
    {'name': 'resources/audio/IF/030_IF_A_T1T4_IQ.wav', 'path': 'resources/audio/IF/030_IF_A_T1T4_IQ.wav'},
    {'name': 'resources/audio/IF/093_IF_A_T3T4_WQ.wav', 'path': 'resources/audio/IF/093_IF_A_T3T4_WQ.wav'},
    {'name': 'resources/audio/IF/319_IF_C_T2T4_MQ.wav', 'path': 'resources/audio/IF/319_IF_C_T2T4_MQ.wav'},
    {'name': 'resources/audio/IF/154_IF_B_T1T4_IS.wav', 'path': 'resources/audio/IF/154_IF_B_T1T4_IS.wav'},
    {'name': 'resources/audio/IF/435_IF_D_T2T3_MS.wav', 'path': 'resources/audio/IF/435_IF_D_T2T3_MS.wav'},
    {'name': 'resources/audio/IF/123_IF_A_T4T4_MS.wav', 'path': 'resources/audio/IF/123_IF_A_T4T4_MS.wav'},
    {'name': 'resources/audio/IF/054_IF_A_T2T3_IQ.wav', 'path': 'resources/audio/IF/054_IF_A_T2T3_IQ.wav'},
    {'name': 'resources/audio/IF/489_IF_D_T4T2_WS.wav', 'path': 'resources/audio/IF/489_IF_D_T4T2_WS.wav'},
    {'name': 'resources/audio/IF/308_IF_C_T2T3_FS.wav', 'path': 'resources/audio/IF/308_IF_C_T2T3_FS.wav'},
    {'name': 'resources/list3.csv', 'path': 'resources/list3.csv'},
    {'name': 'resources/audio/IF/353_IF_C_T4T1_WS.wav', 'path': 'resources/audio/IF/353_IF_C_T4T1_WS.wav'},
    {'name': 'resources/audio/IF/391_IF_D_T1T1_MQ.wav', 'path': 'resources/audio/IF/391_IF_D_T1T1_MQ.wav'},
    {'name': 'resources/audio/IF/312_IF_C_T2T3_FQ.wav', 'path': 'resources/audio/IF/312_IF_C_T2T3_FQ.wav'},
    {'name': 'resources/audio/IF/064_IF_A_T2T4_FQ.wav', 'path': 'resources/audio/IF/064_IF_A_T2T4_FQ.wav'},
    {'name': 'resources/audio/IF/330_IF_C_T3T2_IS.wav', 'path': 'resources/audio/IF/330_IF_C_T3T2_IS.wav'},
    {'name': 'resources/audio/IF/222_IF_B_T3T4_IQ.wav', 'path': 'resources/audio/IF/222_IF_B_T3T4_IQ.wav'},
    {'name': 'resources/audio/IF/164_IF_B_T2T1_FS.wav', 'path': 'resources/audio/IF/164_IF_B_T2T1_FS.wav'},
    {'name': 'resources/audio/IF/139_IF_B_T1T2_MS.wav', 'path': 'resources/audio/IF/139_IF_B_T1T2_MS.wav'},
    {'name': 'resources/audio/IF/094_IF_A_T3T4_IQ.wav', 'path': 'resources/audio/IF/094_IF_A_T3T4_IQ.wav'},
    {'name': 'resources/audio/IF/415_IF_D_T1T4_MQ.wav', 'path': 'resources/audio/IF/415_IF_D_T1T4_MQ.wav'},
    {'name': 'resources/audio/IF/352_IF_C_T3T4_FQ.wav', 'path': 'resources/audio/IF/352_IF_C_T3T4_FQ.wav'},
    {'name': 'resources/audio/IF/378_IF_C_T4T4_IS.wav', 'path': 'resources/audio/IF/378_IF_C_T4T4_IS.wav'},
    {'name': 'resources/audio/IF/096_IF_A_T3T4_FQ.wav', 'path': 'resources/audio/IF/096_IF_A_T3T4_FQ.wav'},
    {'name': 'resources/audio/IF/355_IF_C_T4T1_MS.wav', 'path': 'resources/audio/IF/355_IF_C_T4T1_MS.wav'},
    {'name': 'resources/audio/IF/137_IF_B_T1T2_WS.wav', 'path': 'resources/audio/IF/137_IF_B_T1T2_WS.wav'},
    {'name': 'resources/audio/IF/450_IF_D_T3T1_IS.wav', 'path': 'resources/audio/IF/450_IF_D_T3T1_IS.wav'},
    {'name': 'resources/audio/IF/230_IF_B_T4T1_IQ.wav', 'path': 'resources/audio/IF/230_IF_B_T4T1_IQ.wav'},
    {'name': 'resources/audio/IF/209_IF_B_T3T3_WS.wav', 'path': 'resources/audio/IF/209_IF_B_T3T3_WS.wav'},
    {'name': 'resources/audio/IF/370_IF_C_T4T3_IS.wav', 'path': 'resources/audio/IF/370_IF_C_T4T3_IS.wav'},
    {'name': 'resources/audio/IF/037_IF_A_T2T1_WQ.wav', 'path': 'resources/audio/IF/037_IF_A_T2T1_WQ.wav'},
    {'name': 'resources/audio/IF/067_IF_A_T3T1_MS.wav', 'path': 'resources/audio/IF/067_IF_A_T3T1_MS.wav'},
    {'name': 'resources/audio/IF/372_IF_C_T4T3_FS.wav', 'path': 'resources/audio/IF/372_IF_C_T4T3_FS.wav'},
    {'name': 'resources/audio/IF/005_IF_A_T1T1_WQ.wav', 'path': 'resources/audio/IF/005_IF_A_T1T1_WQ.wav'},
    {'name': 'resources/audio/IF/461_IF_D_T3T2_WQ.wav', 'path': 'resources/audio/IF/461_IF_D_T3T2_WQ.wav'},
    {'name': 'resources/audio/IF/186_IF_B_T2T4_IS.wav', 'path': 'resources/audio/IF/186_IF_B_T2T4_IS.wav'},
    {'name': 'resources/audio/IF/026_IF_A_T1T4_IS.wav', 'path': 'resources/audio/IF/026_IF_A_T1T4_IS.wav'},
    {'name': 'resources/audio/IF/440_IF_D_T2T3_FQ.wav', 'path': 'resources/audio/IF/440_IF_D_T2T3_FQ.wav'},
    {'name': 'resources/audio/IF/304_IF_C_T2T2_FQ.wav', 'path': 'resources/audio/IF/304_IF_C_T2T2_FQ.wav'},
    {'name': 'resources/audio/IF/194_IF_B_T3T1_IS.wav', 'path': 'resources/audio/IF/194_IF_B_T3T1_IS.wav'},
    {'name': 'resources/audio/IF/386_IF_D_T1T1_IS.wav', 'path': 'resources/audio/IF/386_IF_D_T1T1_IS.wav'},
    {'name': 'resources/audio/IF/365_IF_C_T4T2_WQ.wav', 'path': 'resources/audio/IF/365_IF_C_T4T2_WQ.wav'},
    {'name': 'resources/audio/IF/171_IF_B_T2T2_MS.wav', 'path': 'resources/audio/IF/171_IF_B_T2T2_MS.wav'},
    {'name': 'resources/audio/IF/219_IF_B_T3T4_MS.wav', 'path': 'resources/audio/IF/219_IF_B_T3T4_MS.wav'},
    {'name': 'resources/audio/IF/009_IF_A_T1T2_WS.wav', 'path': 'resources/audio/IF/009_IF_A_T1T2_WS.wav'},
    {'name': 'resources/audio/IF/399_IF_D_T1T2_MQ.wav', 'path': 'resources/audio/IF/399_IF_D_T1T2_MQ.wav'},
    {'name': 'resources/audio/IF/422_IF_D_T2T1_IQ.wav', 'path': 'resources/audio/IF/422_IF_D_T2T1_IQ.wav'},
    {'name': 'resources/audio/IF/185_IF_B_T2T4_WS.wav', 'path': 'resources/audio/IF/185_IF_B_T2T4_WS.wav'},
    {'name': 'resources/audio/IF/340_IF_C_T3T3_FS.wav', 'path': 'resources/audio/IF/340_IF_C_T3T3_FS.wav'},
    {'name': 'resources/audio/IF/368_IF_C_T4T2_FQ.wav', 'path': 'resources/audio/IF/368_IF_C_T4T2_FQ.wav'},
    {'name': 'resources/audio/IF/020_IF_A_T1T3_FS.wav', 'path': 'resources/audio/IF/020_IF_A_T1T3_FS.wav'},
    {'name': 'resources/audio/IF/048_IF_A_T2T2_FQ.wav', 'path': 'resources/audio/IF/048_IF_A_T2T2_FQ.wav'},
    {'name': 'resources/audio/IF/231_IF_B_T4T1_MQ.wav', 'path': 'resources/audio/IF/231_IF_B_T4T1_MQ.wav'},
    {'name': 'resources/audio/IF/169_IF_B_T2T2_WS.wav', 'path': 'resources/audio/IF/169_IF_B_T2T2_WS.wav'},
    {'name': 'resources/audio/IF/276_IF_C_T1T3_FS.wav', 'path': 'resources/audio/IF/276_IF_C_T1T3_FS.wav'},
    {'name': 'resources/audio/IF/255_IF_B_T4T4_MQ.wav', 'path': 'resources/audio/IF/255_IF_B_T4T4_MQ.wav'},
    {'name': 'resources/audio/IF/448_IF_D_T2T4_FQ.wav', 'path': 'resources/audio/IF/448_IF_D_T2T4_FQ.wav'},
    {'name': 'resources/audio/IF/258_IF_C_T1T1_IS.wav', 'path': 'resources/audio/IF/258_IF_C_T1T1_IS.wav'},
    {'name': 'resources/audio/IF/377_IF_C_T4T4_WS.wav', 'path': 'resources/audio/IF/377_IF_C_T4T4_WS.wav'},
    {'name': 'resources/audio/IF/090_IF_A_T3T4_IS.wav', 'path': 'resources/audio/IF/090_IF_A_T3T4_IS.wav'},
    {'name': 'resources/audio/IF/511_IF_D_T4T4_MQ.wav', 'path': 'resources/audio/IF/511_IF_D_T4T4_MQ.wav'},
    {'name': 'resources/audio/IF/408_IF_D_T1T3_FQ.wav', 'path': 'resources/audio/IF/408_IF_D_T1T3_FQ.wav'},
    {'name': 'resources/audio/IF/507_IF_D_T4T4_MS.wav', 'path': 'resources/audio/IF/507_IF_D_T4T4_MS.wav'},
    {'name': 'resources/audio/IF/213_IF_B_T3T3_WQ.wav', 'path': 'resources/audio/IF/213_IF_B_T3T3_WQ.wav'},
    {'name': 'resources/audio/IF/133_IF_B_T1T1_WQ.wav', 'path': 'resources/audio/IF/133_IF_B_T1T1_WQ.wav'},
    {'name': 'resources/audio/IF/195_IF_B_T3T1_MS.wav', 'path': 'resources/audio/IF/195_IF_B_T3T1_MS.wav'},
    {'name': 'resources/audio/IF/102_IF_A_T4T1_IQ.wav', 'path': 'resources/audio/IF/102_IF_A_T4T1_IQ.wav'},
    {'name': 'resources/audio/IF/205_IF_B_T3T2_WQ.wav', 'path': 'resources/audio/IF/205_IF_B_T3T2_WQ.wav'},
    {'name': 'resources/audio/IF/084_IF_A_T3T3_FS.wav', 'path': 'resources/audio/IF/084_IF_A_T3T3_FS.wav'},
    {'name': 'resources/audio/IF/072_IF_A_T3T1_FQ.wav', 'path': 'resources/audio/IF/072_IF_A_T3T1_FQ.wav'},
    {'name': 'resources/audio/IF/178_IF_B_T2T3_IS.wav', 'path': 'resources/audio/IF/178_IF_B_T2T3_IS.wav'},
    {'name': 'resources/audio/IF/501_IF_D_T4T3_WQ.wav', 'path': 'resources/audio/IF/501_IF_D_T4T3_WQ.wav'},
    {'name': 'resources/audio/IF/117_IF_A_T4T3_WQ.wav', 'path': 'resources/audio/IF/117_IF_A_T4T3_WQ.wav'},
    {'name': 'resources/audio/IF/341_IF_C_T3T3_WQ.wav', 'path': 'resources/audio/IF/341_IF_C_T3T3_WQ.wav'},
    {'name': 'resources/audio/IF/481_IF_D_T4T1_WS.wav', 'path': 'resources/audio/IF/481_IF_D_T4T1_WS.wav'},
    {'name': 'resources/audio/IF/452_IF_D_T3T1_FS.wav', 'path': 'resources/audio/IF/452_IF_D_T3T1_FS.wav'},
    {'name': 'resources/audio/IF/392_IF_D_T1T1_FQ.wav', 'path': 'resources/audio/IF/392_IF_D_T1T1_FQ.wav'},
    {'name': 'resources/audio/IF/254_IF_B_T4T4_IQ.wav', 'path': 'resources/audio/IF/254_IF_B_T4T4_IQ.wav'},
    {'name': 'resources/audio/IF/270_IF_C_T1T2_IQ.wav', 'path': 'resources/audio/IF/270_IF_C_T1T2_IQ.wav'},
    {'name': 'resources/audio/IF/257_IF_C_T1T1_WS.wav', 'path': 'resources/audio/IF/257_IF_C_T1T1_WS.wav'},
    {'name': 'resources/audio/IF/118_IF_A_T4T3_IQ.wav', 'path': 'resources/audio/IF/118_IF_A_T4T3_IQ.wav'},
    {'name': 'resources/audio/IF/261_IF_C_T1T1_WQ.wav', 'path': 'resources/audio/IF/261_IF_C_T1T1_WQ.wav'},
    {'name': 'resources/audio/IF/284_IF_C_T1T4_FS.wav', 'path': 'resources/audio/IF/284_IF_C_T1T4_FS.wav'},
    {'name': 'resources/audio/IF/127_IF_A_T4T4_MQ.wav', 'path': 'resources/audio/IF/127_IF_A_T4T4_MQ.wav'},
    {'name': 'resources/audio/IF/116_IF_A_T4T3_FS.wav', 'path': 'resources/audio/IF/116_IF_A_T4T3_FS.wav'},
    {'name': 'resources/audio/IF/468_IF_D_T3T3_FS.wav', 'path': 'resources/audio/IF/468_IF_D_T3T3_FS.wav'},
    {'name': 'resources/audio/IF/297_IF_C_T2T2_WS.wav', 'path': 'resources/audio/IF/297_IF_C_T2T2_WS.wav'},
    {'name': 'resources/audio/IF/086_IF_A_T3T3_IQ.wav', 'path': 'resources/audio/IF/086_IF_A_T3T3_IQ.wav'},
    {'name': 'resources/audio/IF/484_IF_D_T4T1_FS.wav', 'path': 'resources/audio/IF/484_IF_D_T4T1_FS.wav'},
    {'name': 'resources/audio/IF/011_IF_A_T1T2_MS.wav', 'path': 'resources/audio/IF/011_IF_A_T1T2_MS.wav'},
    {'name': 'resources/audio/IF/112_IF_A_T4T2_FQ.wav', 'path': 'resources/audio/IF/112_IF_A_T4T2_FQ.wav'},
    {'name': 'resources/audio/IF/078_IF_A_T3T2_IQ.wav', 'path': 'resources/audio/IF/078_IF_A_T3T2_IQ.wav'},
    {'name': 'resources/audio/IF/491_IF_D_T4T2_MS.wav', 'path': 'resources/audio/IF/491_IF_D_T4T2_MS.wav'},
    {'name': 'resources/audio/IF/357_IF_C_T4T1_WQ.wav', 'path': 'resources/audio/IF/357_IF_C_T4T1_WQ.wav'},
    {'name': 'resources/audio/IF/008_IF_A_T1T1_FQ.wav', 'path': 'resources/audio/IF/008_IF_A_T1T1_FQ.wav'},
    {'name': 'resources/audio/IF/041_IF_A_T2T2_WS.wav', 'path': 'resources/audio/IF/041_IF_A_T2T2_WS.wav'},
    {'name': 'resources/audio/IF/106_IF_A_T4T2_IS.wav', 'path': 'resources/audio/IF/106_IF_A_T4T2_IS.wav'},
    {'name': 'resources/audio/IF/475_IF_D_T3T4_MS.wav', 'path': 'resources/audio/IF/475_IF_D_T3T4_MS.wav'},
    {'name': 'resources/audio/IF/343_IF_C_T3T3_MQ.wav', 'path': 'resources/audio/IF/343_IF_C_T3T3_MQ.wav'},
    {'name': 'resources/audio/IF/376_IF_C_T4T3_FQ.wav', 'path': 'resources/audio/IF/376_IF_C_T4T3_FQ.wav'},
    {'name': 'resources/audio/IF/397_IF_D_T1T2_WQ.wav', 'path': 'resources/audio/IF/397_IF_D_T1T2_WQ.wav'},
    {'name': 'resources/audio/IF/050_IF_A_T2T3_IS.wav', 'path': 'resources/audio/IF/050_IF_A_T2T3_IS.wav'},
    {'name': 'resources/audio/IF/305_IF_C_T2T3_WS.wav', 'path': 'resources/audio/IF/305_IF_C_T2T3_WS.wav'},
    {'name': 'resources/audio/IF/158_IF_B_T1T4_IQ.wav', 'path': 'resources/audio/IF/158_IF_B_T1T4_IQ.wav'},
    {'name': 'resources/audio/IF/267_IF_C_T1T2_MS.wav', 'path': 'resources/audio/IF/267_IF_C_T1T2_MS.wav'},
    {'name': 'resources/audio/IF/203_IF_B_T3T2_MS.wav', 'path': 'resources/audio/IF/203_IF_B_T3T2_MS.wav'},
    {'name': 'resources/audio/IF/172_IF_B_T2T2_FS.wav', 'path': 'resources/audio/IF/172_IF_B_T2T2_FS.wav'},
    {'name': 'resources/audio/IF/416_IF_D_T1T4_FQ.wav', 'path': 'resources/audio/IF/416_IF_D_T1T4_FQ.wav'},
    {'name': 'resources/audio/IF/029_IF_A_T1T4_WQ.wav', 'path': 'resources/audio/IF/029_IF_A_T1T4_WQ.wav'},
    {'name': 'resources/audio/IF/308_IF_C_T2T3_FS.wav', 'path': 'resources/audio/IF/308_IF_C_T2T3_FS.wav'},
    {'name': 'resources/audio/IF/504_IF_D_T4T3_FQ.wav', 'path': 'resources/audio/IF/504_IF_D_T4T3_FQ.wav'},
    {'name': 'resources/audio/IF/227_IF_B_T4T1_MS.wav', 'path': 'resources/audio/IF/227_IF_B_T4T1_MS.wav'},
    {'name': 'resources/audio/IF/324_IF_C_T3T1_FS.wav', 'path': 'resources/audio/IF/324_IF_C_T3T1_FS.wav'},
    {'name': 'resources/audio/IF/495_IF_D_T4T2_MQ.wav', 'path': 'resources/audio/IF/495_IF_D_T4T2_MQ.wav'},
    {'name': 'resources/audio/IF/319_IF_C_T2T4_MQ.wav', 'path': 'resources/audio/IF/319_IF_C_T2T4_MQ.wav'},
    {'name': 'resources/audio/IF/197_IF_B_T3T1_WQ.wav', 'path': 'resources/audio/IF/197_IF_B_T3T1_WQ.wav'},
    {'name': 'resources/audio/IF/449_IF_D_T3T1_WS.wav', 'path': 'resources/audio/IF/449_IF_D_T3T1_WS.wav'},
    {'name': 'resources/audio/IF/439_IF_D_T2T3_MQ.wav', 'path': 'resources/audio/IF/439_IF_D_T2T3_MQ.wav'},
    {'name': 'resources/audio/IF/277_IF_C_T1T3_WQ.wav', 'path': 'resources/audio/IF/277_IF_C_T1T3_WQ.wav'},
    {'name': 'resources/audio/IF/054_IF_A_T2T3_IQ.wav', 'path': 'resources/audio/IF/054_IF_A_T2T3_IQ.wav'},
    {'name': 'resources/audio/IF/371_IF_C_T4T3_MS.wav', 'path': 'resources/audio/IF/371_IF_C_T4T3_MS.wav'},
    {'name': 'resources/audio/IF/315_IF_C_T2T4_MS.wav', 'path': 'resources/audio/IF/315_IF_C_T2T4_MS.wav'},
    {'name': 'resources/audio/IF/414_IF_D_T1T4_IQ.wav', 'path': 'resources/audio/IF/414_IF_D_T1T4_IQ.wav'},
    {'name': 'resources/audio/IF/307_IF_C_T2T3_MS.wav', 'path': 'resources/audio/IF/307_IF_C_T2T3_MS.wav'},
    {'name': 'resources/audio/IF/388_IF_D_T1T1_FS.wav', 'path': 'resources/audio/IF/388_IF_D_T1T1_FS.wav'},
    {'name': 'resources/audio/IF/437_IF_D_T2T3_WQ.wav', 'path': 'resources/audio/IF/437_IF_D_T2T3_WQ.wav'},
    {'name': 'resources/audio/IF/331_IF_C_T3T2_MS.wav', 'path': 'resources/audio/IF/331_IF_C_T3T2_MS.wav'},
    {'name': 'resources/audio/IF/196_IF_B_T3T1_FS.wav', 'path': 'resources/audio/IF/196_IF_B_T3T1_FS.wav'},
    {'name': 'resources/audio/IF/309_IF_C_T2T3_WQ.wav', 'path': 'resources/audio/IF/309_IF_C_T2T3_WQ.wav'},
    {'name': 'resources/audio/IF/268_IF_C_T1T2_FS.wav', 'path': 'resources/audio/IF/268_IF_C_T1T2_FS.wav'},
    {'name': 'resources/audio/IF/272_IF_C_T1T2_FQ.wav', 'path': 'resources/audio/IF/272_IF_C_T1T2_FQ.wav'},
    {'name': 'resources/audio/IF/350_IF_C_T3T4_IQ.wav', 'path': 'resources/audio/IF/350_IF_C_T3T4_IQ.wav'},
    {'name': 'resources/audio/IF/407_IF_D_T1T3_MQ.wav', 'path': 'resources/audio/IF/407_IF_D_T1T3_MQ.wav'},
    {'name': 'resources/audio/IF/300_IF_C_T2T2_FS.wav', 'path': 'resources/audio/IF/300_IF_C_T2T2_FS.wav'},
    {'name': 'resources/audio/IF/482_IF_D_T4T1_IS.wav', 'path': 'resources/audio/IF/482_IF_D_T4T1_IS.wav'},
    {'name': 'resources/audio/IF/462_IF_D_T3T2_IQ.wav', 'path': 'resources/audio/IF/462_IF_D_T3T2_IQ.wav'},
    {'name': 'resources/audio/IF/434_IF_D_T2T3_IS.wav', 'path': 'resources/audio/IF/434_IF_D_T2T3_IS.wav'},
    {'name': 'resources/audio/IF/077_IF_A_T3T2_WQ.wav', 'path': 'resources/audio/IF/077_IF_A_T3T2_WQ.wav'},
    {'name': 'resources/audio/IF/476_IF_D_T3T4_FS.wav', 'path': 'resources/audio/IF/476_IF_D_T3T4_FS.wav'},
    {'name': 'resources/audio/IF/039_IF_A_T2T1_MQ.wav', 'path': 'resources/audio/IF/039_IF_A_T2T1_MQ.wav'},
    {'name': 'resources/audio/IF/199_IF_B_T3T1_MQ.wav', 'path': 'resources/audio/IF/199_IF_B_T3T1_MQ.wav'},
    {'name': 'resources/audio/IF/201_IF_B_T3T2_WS.wav', 'path': 'resources/audio/IF/201_IF_B_T3T2_WS.wav'},
    {'name': 'resources/audio/IF/396_IF_D_T1T2_FS.wav', 'path': 'resources/audio/IF/396_IF_D_T1T2_FS.wav'},
    {'name': 'resources/audio/IF/334_IF_C_T3T2_IQ.wav', 'path': 'resources/audio/IF/334_IF_C_T3T2_IQ.wav'},
    {'name': 'resources/audio/IF/160_IF_B_T1T4_FQ.wav', 'path': 'resources/audio/IF/160_IF_B_T1T4_FQ.wav'},
    {'name': 'resources/audio/IF/394_IF_D_T1T2_IS.wav', 'path': 'resources/audio/IF/394_IF_D_T1T2_IS.wav'},
    {'name': 'resources/audio/IF/220_IF_B_T3T4_FS.wav', 'path': 'resources/audio/IF/220_IF_B_T3T4_FS.wav'},
    {'name': 'resources/audio/IF/316_IF_C_T2T4_FS.wav', 'path': 'resources/audio/IF/316_IF_C_T2T4_FS.wav'},
    {'name': 'resources/audio/IF/318_IF_C_T2T4_IQ.wav', 'path': 'resources/audio/IF/318_IF_C_T2T4_IQ.wav'},
    {'name': 'resources/audio/IF/101_IF_A_T4T1_WQ.wav', 'path': 'resources/audio/IF/101_IF_A_T4T1_WQ.wav'},
    {'name': 'resources/audio/IF/249_IF_B_T4T4_WS.wav', 'path': 'resources/audio/IF/249_IF_B_T4T4_WS.wav'},
    {'name': 'resources/audio/IF/509_IF_D_T4T4_WQ.wav', 'path': 'resources/audio/IF/509_IF_D_T4T4_WQ.wav'},
    {'name': 'resources/audio/IF/289_IF_C_T2T1_WS.wav', 'path': 'resources/audio/IF/289_IF_C_T2T1_WS.wav'},
    {'name': 'resources/audio/IF/247_IF_B_T4T3_MQ.wav', 'path': 'resources/audio/IF/247_IF_B_T4T3_MQ.wav'},
    {'name': 'resources/audio/IF/062_IF_A_T2T4_IQ.wav', 'path': 'resources/audio/IF/062_IF_A_T2T4_IQ.wav'},
    {'name': 'resources/audio/IF/498_IF_D_T4T3_IS.wav', 'path': 'resources/audio/IF/498_IF_D_T4T3_IS.wav'},
    {'name': 'resources/audio/IF/486_IF_D_T4T1_IQ.wav', 'path': 'resources/audio/IF/486_IF_D_T4T1_IQ.wav'},
    {'name': 'resources/audio/IF/466_IF_D_T3T3_IS.wav', 'path': 'resources/audio/IF/466_IF_D_T3T3_IS.wav'},
    {'name': 'resources/audio/IF/246_IF_B_T4T3_IQ.wav', 'path': 'resources/audio/IF/246_IF_B_T4T3_IQ.wav'},
    {'name': 'resources/audio/IF/395_IF_D_T1T2_MS.wav', 'path': 'resources/audio/IF/395_IF_D_T1T2_MS.wav'},
    {'name': 'resources/audio/IF/292_IF_C_T2T1_FS.wav', 'path': 'resources/audio/IF/292_IF_C_T2T1_FS.wav'},
    {'name': 'resources/audio/IF/022_IF_A_T1T3_IQ.wav', 'path': 'resources/audio/IF/022_IF_A_T1T3_IQ.wav'},
    {'name': 'resources/audio/IF/212_IF_B_T3T3_FS.wav', 'path': 'resources/audio/IF/212_IF_B_T3T3_FS.wav'},
    {'name': 'resources/audio/IF/400_IF_D_T1T2_FQ.wav', 'path': 'resources/audio/IF/400_IF_D_T1T2_FQ.wav'},
    {'name': 'resources/audio/IF/426_IF_D_T2T2_IS.wav', 'path': 'resources/audio/IF/426_IF_D_T2T2_IS.wav'},
    {'name': 'resources/audio/IF/428_IF_D_T2T2_FS.wav', 'path': 'resources/audio/IF/428_IF_D_T2T2_FS.wav'},
    {'name': 'resources/audio/IF/238_IF_B_T4T2_IQ.wav', 'path': 'resources/audio/IF/238_IF_B_T4T2_IQ.wav'},
    {'name': 'resources/audio/IF/153_IF_B_T1T4_WS.wav', 'path': 'resources/audio/IF/153_IF_B_T1T4_WS.wav'},
    {'name': 'resources/audio/IF/015_IF_A_T1T2_MQ.wav', 'path': 'resources/audio/IF/015_IF_A_T1T2_MQ.wav'},
    {'name': 'resources/audio/IF/409_IF_D_T1T4_WS.wav', 'path': 'resources/audio/IF/409_IF_D_T1T4_WS.wav'},
    {'name': 'resources/audio/IF/191_IF_B_T2T4_MQ.wav', 'path': 'resources/audio/IF/191_IF_B_T2T4_MQ.wav'},
    {'name': 'resources/audio/IF/239_IF_B_T4T2_MQ.wav', 'path': 'resources/audio/IF/239_IF_B_T4T2_MQ.wav'},
    {'name': 'resources/audio/IF/458_IF_D_T3T2_IS.wav', 'path': 'resources/audio/IF/458_IF_D_T3T2_IS.wav'},
    {'name': 'resources/audio/IF/056_IF_A_T2T3_FQ.wav', 'path': 'resources/audio/IF/056_IF_A_T2T3_FQ.wav'},
    {'name': 'resources/audio/IF/380_IF_C_T4T4_FS.wav', 'path': 'resources/audio/IF/380_IF_C_T4T4_FS.wav'},
    {'name': 'resources/audio/IF/485_IF_D_T4T1_WQ.wav', 'path': 'resources/audio/IF/485_IF_D_T4T1_WQ.wav'},
    {'name': 'resources/audio/IF/179_IF_B_T2T3_MS.wav', 'path': 'resources/audio/IF/179_IF_B_T2T3_MS.wav'},
    {'name': 'resources/audio/IF/433_IF_D_T2T3_WS.wav', 'path': 'resources/audio/IF/433_IF_D_T2T3_WS.wav'},
    {'name': 'resources/audio/IF/326_IF_C_T3T1_IQ.wav', 'path': 'resources/audio/IF/326_IF_C_T3T1_IQ.wav'},
    {'name': 'resources/audio/IF/252_IF_B_T4T4_FS.wav', 'path': 'resources/audio/IF/252_IF_B_T4T4_FS.wav'},
    {'name': 'resources/audio/IF/406_IF_D_T1T3_IQ.wav', 'path': 'resources/audio/IF/406_IF_D_T1T3_IQ.wav'},
    {'name': 'resources/audio/IF/237_IF_B_T4T2_WQ.wav', 'path': 'resources/audio/IF/237_IF_B_T4T2_WQ.wav'},
    {'name': 'resources/audio/IF/329_IF_C_T3T2_WS.wav', 'path': 'resources/audio/IF/329_IF_C_T3T2_WS.wav'},
    {'name': 'resources/audio/IF/383_IF_C_T4T4_MQ.wav', 'path': 'resources/audio/IF/383_IF_C_T4T4_MQ.wav'},
    {'name': 'resources/audio/IF/351_IF_C_T3T4_MQ.wav', 'path': 'resources/audio/IF/351_IF_C_T3T4_MQ.wav'},
    {'name': 'resources/audio/IF/100_IF_A_T4T1_FS.wav', 'path': 'resources/audio/IF/100_IF_A_T4T1_FS.wav'},
    {'name': 'resources/audio/IF/338_IF_C_T3T3_IS.wav', 'path': 'resources/audio/IF/338_IF_C_T3T3_IS.wav'},
    {'name': 'resources/audio/IF/445_IF_D_T2T4_WQ.wav', 'path': 'resources/audio/IF/445_IF_D_T2T4_WQ.wav'},
    {'name': 'resources/audio/IF/004_IF_A_T1T1_FS.wav', 'path': 'resources/audio/IF/004_IF_A_T1T1_FS.wav'},
    {'name': 'resources/audio/IF/108_IF_A_T4T2_FS.wav', 'path': 'resources/audio/IF/108_IF_A_T4T2_FS.wav'},
    {'name': 'resources/audio/IF/273_IF_C_T1T3_WS.wav', 'path': 'resources/audio/IF/273_IF_C_T1T3_WS.wav'},
    {'name': 'resources/audio/IF/038_IF_A_T2T1_IQ.wav', 'path': 'resources/audio/IF/038_IF_A_T2T1_IQ.wav'},
    {'name': 'resources/audio/IF/184_IF_B_T2T3_FQ.wav', 'path': 'resources/audio/IF/184_IF_B_T2T3_FQ.wav'},
    {'name': 'resources/audio/IF/018_IF_A_T1T3_IS.wav', 'path': 'resources/audio/IF/018_IF_A_T1T3_IS.wav'},
    {'name': 'resources/audio/IF/193_IF_B_T3T1_WS.wav', 'path': 'resources/audio/IF/193_IF_B_T3T1_WS.wav'},
    {'name': 'resources/audio/IF/295_IF_C_T2T1_MQ.wav', 'path': 'resources/audio/IF/295_IF_C_T2T1_MQ.wav'},
    {'name': 'resources/audio/IF/025_IF_A_T1T4_WS.wav', 'path': 'resources/audio/IF/025_IF_A_T1T4_WS.wav'},
    {'name': 'resources/audio/IF/424_IF_D_T2T1_FQ.wav', 'path': 'resources/audio/IF/424_IF_D_T2T1_FQ.wav'},
    {'name': 'resources/audio/IF/043_IF_A_T2T2_MS.wav', 'path': 'resources/audio/IF/043_IF_A_T2T2_MS.wav'},
    {'name': 'resources/audio/IF/134_IF_B_T1T1_IQ.wav', 'path': 'resources/audio/IF/134_IF_B_T1T1_IQ.wav'},
    {'name': 'resources/audio/IF/401_IF_D_T1T3_WS.wav', 'path': 'resources/audio/IF/401_IF_D_T1T3_WS.wav'},
    {'name': 'resources/audio/IF/159_IF_B_T1T4_MQ.wav', 'path': 'resources/audio/IF/159_IF_B_T1T4_MQ.wav'},
    {'name': 'resources/audio/IF/166_IF_B_T2T1_IQ.wav', 'path': 'resources/audio/IF/166_IF_B_T2T1_IQ.wav'},
    {'name': 'resources/audio/IF/260_IF_C_T1T1_FS.wav', 'path': 'resources/audio/IF/260_IF_C_T1T1_FS.wav'},
    {'name': 'resources/audio/IF/089_IF_A_T3T4_WS.wav', 'path': 'resources/audio/IF/089_IF_A_T3T4_WS.wav'},
    {'name': 'resources/audio/IF/002_IF_A_T1T1_IS.wav', 'path': 'resources/audio/IF/002_IF_A_T1T1_IS.wav'},
    {'name': 'resources/audio/IF/447_IF_D_T2T4_MQ.wav', 'path': 'resources/audio/IF/447_IF_D_T2T4_MQ.wav'},
    {'name': 'resources/audio/IF/369_IF_C_T4T3_WS.wav', 'path': 'resources/audio/IF/369_IF_C_T4T3_WS.wav'},
    {'name': 'resources/audio/IF/034_IF_A_T2T1_IS.wav', 'path': 'resources/audio/IF/034_IF_A_T2T1_IS.wav'},
    {'name': 'resources/audio/IF/107_IF_A_T4T2_MS.wav', 'path': 'resources/audio/IF/107_IF_A_T4T2_MS.wav'},
    {'name': 'resources/audio/IF/479_IF_D_T3T4_MQ.wav', 'path': 'resources/audio/IF/479_IF_D_T3T4_MQ.wav'},
    {'name': 'resources/audio/IF/215_IF_B_T3T3_MQ.wav', 'path': 'resources/audio/IF/215_IF_B_T3T3_MQ.wav'},
    {'name': 'resources/audio/IF/348_IF_C_T3T4_FS.wav', 'path': 'resources/audio/IF/348_IF_C_T3T4_FS.wav'},
    {'name': 'resources/audio/IF/162_IF_B_T2T1_IS.wav', 'path': 'resources/audio/IF/162_IF_B_T2T1_IS.wav'},
    {'name': 'resources/audio/IF/259_IF_C_T1T1_MS.wav', 'path': 'resources/audio/IF/259_IF_C_T1T1_MS.wav'},
    {'name': 'resources/audio/IF/183_IF_B_T2T3_MQ.wav', 'path': 'resources/audio/IF/183_IF_B_T2T3_MQ.wav'},
    {'name': 'resources/audio/IF/079_IF_A_T3T2_MQ.wav', 'path': 'resources/audio/IF/079_IF_A_T3T2_MQ.wav'},
    {'name': 'resources/audio/IF/136_IF_B_T1T1_FQ.wav', 'path': 'resources/audio/IF/136_IF_B_T1T1_FQ.wav'},
    {'name': 'resources/audio/IF/363_IF_C_T4T2_MS.wav', 'path': 'resources/audio/IF/363_IF_C_T4T2_MS.wav'},
    {'name': 'resources/audio/IF/177_IF_B_T2T3_WS.wav', 'path': 'resources/audio/IF/177_IF_B_T2T3_WS.wav'},
    {'name': 'resources/audio/IF/454_IF_D_T3T1_IQ.wav', 'path': 'resources/audio/IF/454_IF_D_T3T1_IQ.wav'},
    {'name': 'resources/audio/IF/046_IF_A_T2T2_IQ.wav', 'path': 'resources/audio/IF/046_IF_A_T2T2_IQ.wav'},
    {'name': 'resources/audio/IF/441_IF_D_T2T4_WS.wav', 'path': 'resources/audio/IF/441_IF_D_T2T4_WS.wav'},
    {'name': 'resources/audio/IF/339_IF_C_T3T3_MS.wav', 'path': 'resources/audio/IF/339_IF_C_T3T3_MS.wav'},
    {'name': 'resources/audio/IF/510_IF_D_T4T4_IQ.wav', 'path': 'resources/audio/IF/510_IF_D_T4T4_IQ.wav'},
    {'name': 'resources/audio/IF/333_IF_C_T3T2_WQ.wav', 'path': 'resources/audio/IF/333_IF_C_T3T2_WQ.wav'},
    {'name': 'resources/audio/IF/489_IF_D_T4T2_WS.wav', 'path': 'resources/audio/IF/489_IF_D_T4T2_WS.wav'},
    {'name': 'resources/audio/IF/244_IF_B_T4T3_FS.wav', 'path': 'resources/audio/IF/244_IF_B_T4T3_FS.wav'},
    {'name': 'resources/audio/IF/444_IF_D_T2T4_FS.wav', 'path': 'resources/audio/IF/444_IF_D_T2T4_FS.wav'},
    {'name': 'resources/audio/IF/359_IF_C_T4T1_MQ.wav', 'path': 'resources/audio/IF/359_IF_C_T4T1_MQ.wav'},
    {'name': 'resources/audio/IF/088_IF_A_T3T3_FQ.wav', 'path': 'resources/audio/IF/088_IF_A_T3T3_FQ.wav'},
    {'name': 'resources/audio/IF/285_IF_C_T1T4_WQ.wav', 'path': 'resources/audio/IF/285_IF_C_T1T4_WQ.wav'},
    {'name': 'resources/audio/IF/314_IF_C_T2T4_IS.wav', 'path': 'resources/audio/IF/314_IF_C_T2T4_IS.wav'},
    {'name': 'resources/audio/IF/214_IF_B_T3T3_IQ.wav', 'path': 'resources/audio/IF/214_IF_B_T3T3_IQ.wav'},
    {'name': 'resources/audio/IF/248_IF_B_T4T3_FQ.wav', 'path': 'resources/audio/IF/248_IF_B_T4T3_FQ.wav'},
    {'name': 'resources/audio/IF/382_IF_C_T4T4_IQ.wav', 'path': 'resources/audio/IF/382_IF_C_T4T4_IQ.wav'},
    {'name': 'resources/audio/IF/138_IF_B_T1T2_IS.wav', 'path': 'resources/audio/IF/138_IF_B_T1T2_IS.wav'},
    {'name': 'resources/audio/IF/058_IF_A_T2T4_IS.wav', 'path': 'resources/audio/IF/058_IF_A_T2T4_IS.wav'},
    {'name': 'resources/audio/IF/328_IF_C_T3T1_FQ.wav', 'path': 'resources/audio/IF/328_IF_C_T3T1_FQ.wav'},
    {'name': 'resources/audio/IF/075_IF_A_T3T2_MS.wav', 'path': 'resources/audio/IF/075_IF_A_T3T2_MS.wav'},
    {'name': 'resources/audio/IF/224_IF_B_T3T4_FQ.wav', 'path': 'resources/audio/IF/224_IF_B_T3T4_FQ.wav'},
    {'name': 'resources/audio/IF/057_IF_A_T2T4_WS.wav', 'path': 'resources/audio/IF/057_IF_A_T2T4_WS.wav'},
    {'name': 'resources/audio/IF/135_IF_B_T1T1_MQ.wav', 'path': 'resources/audio/IF/135_IF_B_T1T1_MQ.wav'},
    {'name': 'resources/audio/IF/356_IF_C_T4T1_FS.wav', 'path': 'resources/audio/IF/356_IF_C_T4T1_FS.wav'},
    {'name': 'resources/audio/IF/141_IF_B_T1T2_WQ.wav', 'path': 'resources/audio/IF/141_IF_B_T1T2_WQ.wav'},
    {'name': 'resources/audio/IF/360_IF_C_T4T1_FQ.wav', 'path': 'resources/audio/IF/360_IF_C_T4T1_FQ.wav'},
    {'name': 'resources/audio/IF/123_IF_A_T4T4_MS.wav', 'path': 'resources/audio/IF/123_IF_A_T4T4_MS.wav'},
    {'name': 'resources/audio/IF/469_IF_D_T3T3_WQ.wav', 'path': 'resources/audio/IF/469_IF_D_T3T3_WQ.wav'},
    {'name': 'resources/audio/IF/435_IF_D_T2T3_MS.wav', 'path': 'resources/audio/IF/435_IF_D_T2T3_MS.wav'},
    {'name': 'resources/audio/IF/190_IF_B_T2T4_IQ.wav', 'path': 'resources/audio/IF/190_IF_B_T2T4_IQ.wav'},
    {'name': 'resources/audio/IF/226_IF_B_T4T1_IS.wav', 'path': 'resources/audio/IF/226_IF_B_T4T1_IS.wav'},
    {'name': 'resources/audio/IF/431_IF_D_T2T2_MQ.wav', 'path': 'resources/audio/IF/431_IF_D_T2T2_MQ.wav'},
    {'name': 'resources/audio/IF/438_IF_D_T2T3_IQ.wav', 'path': 'resources/audio/IF/438_IF_D_T2T3_IQ.wav'},
    {'name': 'resources/audio/IF/074_IF_A_T3T2_IS.wav', 'path': 'resources/audio/IF/074_IF_A_T3T2_IS.wav'},
    {'name': 'resources/audio/IF/053_IF_A_T2T3_WQ.wav', 'path': 'resources/audio/IF/053_IF_A_T2T3_WQ.wav'},
    {'name': 'resources/audio/IF/113_IF_A_T4T3_WS.wav', 'path': 'resources/audio/IF/113_IF_A_T4T3_WS.wav'},
    {'name': 'resources/audio/IF/418_IF_D_T2T1_IS.wav', 'path': 'resources/audio/IF/418_IF_D_T2T1_IS.wav'},
    {'name': 'resources/audio/IF/366_IF_C_T4T2_IQ.wav', 'path': 'resources/audio/IF/366_IF_C_T4T2_IQ.wav'},
    {'name': 'resources/audio/IF/114_IF_A_T4T3_IS.wav', 'path': 'resources/audio/IF/114_IF_A_T4T3_IS.wav'},
    {'name': 'resources/audio/IF/115_IF_A_T4T3_MS.wav', 'path': 'resources/audio/IF/115_IF_A_T4T3_MS.wav'},
    {'name': 'resources/audio/IF/211_IF_B_T3T3_MS.wav', 'path': 'resources/audio/IF/211_IF_B_T3T3_MS.wav'},
    {'name': 'resources/audio/IF/095_IF_A_T3T4_MQ.wav', 'path': 'resources/audio/IF/095_IF_A_T3T4_MQ.wav'},
    {'name': 'resources/audio/IF/182_IF_B_T2T3_IQ.wav', 'path': 'resources/audio/IF/182_IF_B_T2T3_IQ.wav'},
    {'name': 'resources/audio/IF/385_IF_D_T1T1_WS.wav', 'path': 'resources/audio/IF/385_IF_D_T1T1_WS.wav'},
    {'name': 'resources/audio/IF/478_IF_D_T3T4_IQ.wav', 'path': 'resources/audio/IF/478_IF_D_T3T4_IQ.wav'},
    {'name': 'resources/audio/IF/175_IF_B_T2T2_MQ.wav', 'path': 'resources/audio/IF/175_IF_B_T2T2_MQ.wav'},
    {'name': 'resources/audio/IF/432_IF_D_T2T2_FQ.wav', 'path': 'resources/audio/IF/432_IF_D_T2T2_FQ.wav'},
    {'name': 'resources/audio/IF/031_IF_A_T1T4_MQ.wav', 'path': 'resources/audio/IF/031_IF_A_T1T4_MQ.wav'},
    {'name': 'resources/audio/IF/061_IF_A_T2T4_WQ.wav', 'path': 'resources/audio/IF/061_IF_A_T2T4_WQ.wav'},
    {'name': 'resources/audio/IF/006_IF_A_T1T1_IQ.wav', 'path': 'resources/audio/IF/006_IF_A_T1T1_IQ.wav'},
    {'name': 'resources/audio/IF/442_IF_D_T2T4_IS.wav', 'path': 'resources/audio/IF/442_IF_D_T2T4_IS.wav'},
    {'name': 'resources/audio/IF/502_IF_D_T4T3_IQ.wav', 'path': 'resources/audio/IF/502_IF_D_T4T3_IQ.wav'},
    {'name': 'resources/audio/IF/103_IF_A_T4T1_MQ.wav', 'path': 'resources/audio/IF/103_IF_A_T4T1_MQ.wav'},
    {'name': 'resources/audio/IF/076_IF_A_T3T2_FS.wav', 'path': 'resources/audio/IF/076_IF_A_T3T2_FS.wav'},
    {'name': 'resources/audio/IF/023_IF_A_T1T3_MQ.wav', 'path': 'resources/audio/IF/023_IF_A_T1T3_MQ.wav'},
    {'name': 'resources/audio/IF/483_IF_D_T4T1_MS.wav', 'path': 'resources/audio/IF/483_IF_D_T4T1_MS.wav'},
    {'name': 'resources/audio/IF/082_IF_A_T3T3_IS.wav', 'path': 'resources/audio/IF/082_IF_A_T3T3_IS.wav'},
    {'name': 'resources/audio/IF/503_IF_D_T4T3_MQ.wav', 'path': 'resources/audio/IF/503_IF_D_T4T3_MQ.wav'},
    {'name': 'resources/audio/IF/474_IF_D_T3T4_IS.wav', 'path': 'resources/audio/IF/474_IF_D_T3T4_IS.wav'},
    {'name': 'resources/audio/IF/290_IF_C_T2T1_IS.wav', 'path': 'resources/audio/IF/290_IF_C_T2T1_IS.wav'},
    {'name': 'resources/audio/IF/496_IF_D_T4T2_FQ.wav', 'path': 'resources/audio/IF/496_IF_D_T4T2_FQ.wav'},
    {'name': 'resources/audio/IF/291_IF_C_T2T1_MS.wav', 'path': 'resources/audio/IF/291_IF_C_T2T1_MS.wav'},
    {'name': 'resources/audio/IF/210_IF_B_T3T3_IS.wav', 'path': 'resources/audio/IF/210_IF_B_T3T3_IS.wav'},
    {'name': 'resources/audio/IF/337_IF_C_T3T3_WS.wav', 'path': 'resources/audio/IF/337_IF_C_T3T3_WS.wav'},
    {'name': 'resources/audio/IF/471_IF_D_T3T3_MQ.wav', 'path': 'resources/audio/IF/471_IF_D_T3T3_MQ.wav'},
    {'name': 'resources/audio/IF/302_IF_C_T2T2_IQ.wav', 'path': 'resources/audio/IF/302_IF_C_T2T2_IQ.wav'},
    {'name': 'resources/audio/IF/436_IF_D_T2T3_FS.wav', 'path': 'resources/audio/IF/436_IF_D_T2T3_FS.wav'},
    {'name': 'resources/audio/IF/271_IF_C_T1T2_MQ.wav', 'path': 'resources/audio/IF/271_IF_C_T1T2_MQ.wav'},
    {'name': 'resources/audio/IF/098_IF_A_T4T1_IS.wav', 'path': 'resources/audio/IF/098_IF_A_T4T1_IS.wav'},
    {'name': 'resources/audio/IF/087_IF_A_T3T3_MQ.wav', 'path': 'resources/audio/IF/087_IF_A_T3T3_MQ.wav'},
    {'name': 'resources/audio/IF/091_IF_A_T3T4_MS.wav', 'path': 'resources/audio/IF/091_IF_A_T3T4_MS.wav'},
    {'name': 'resources/audio/IF/198_IF_B_T3T1_IQ.wav', 'path': 'resources/audio/IF/198_IF_B_T3T1_IQ.wav'},
    {'name': 'resources/audio/IF/052_IF_A_T2T3_FS.wav', 'path': 'resources/audio/IF/052_IF_A_T2T3_FS.wav'},
    {'name': 'resources/audio/IF/080_IF_A_T3T2_FQ.wav', 'path': 'resources/audio/IF/080_IF_A_T3T2_FQ.wav'},
    {'name': 'resources/audio/IF/336_IF_C_T3T2_FQ.wav', 'path': 'resources/audio/IF/336_IF_C_T3T2_FQ.wav'},
    {'name': 'resources/audio/IF/446_IF_D_T2T4_IQ.wav', 'path': 'resources/audio/IF/446_IF_D_T2T4_IQ.wav'},
    {'name': 'resources/audio/IF/251_IF_B_T4T4_MS.wav', 'path': 'resources/audio/IF/251_IF_B_T4T4_MS.wav'},
    {'name': 'resources/audio/IF/429_IF_D_T2T2_WQ.wav', 'path': 'resources/audio/IF/429_IF_D_T2T2_WQ.wav'},
    {'name': 'resources/audio/IF/124_IF_A_T4T4_FS.wav', 'path': 'resources/audio/IF/124_IF_A_T4T4_FS.wav'},
    {'name': 'resources/audio/IF/033_IF_A_T2T1_WS.wav', 'path': 'resources/audio/IF/033_IF_A_T2T1_WS.wav'},
    {'name': 'resources/audio/IF/323_IF_C_T3T1_MS.wav', 'path': 'resources/audio/IF/323_IF_C_T3T1_MS.wav'},
    {'name': 'resources/audio/IF/216_IF_B_T3T3_FQ.wav', 'path': 'resources/audio/IF/216_IF_B_T3T3_FQ.wav'},
    {'name': 'resources/audio/IF/242_IF_B_T4T3_IS.wav', 'path': 'resources/audio/IF/242_IF_B_T4T3_IS.wav'},
    {'name': 'resources/audio/IF/280_IF_C_T1T3_FQ.wav', 'path': 'resources/audio/IF/280_IF_C_T1T3_FQ.wav'},
    {'name': 'resources/audio/IF/346_IF_C_T3T4_IS.wav', 'path': 'resources/audio/IF/346_IF_C_T3T4_IS.wav'},
    {'name': 'resources/audio/IF/105_IF_A_T4T2_WS.wav', 'path': 'resources/audio/IF/105_IF_A_T4T2_WS.wav'},
    {'name': 'resources/audio/IF/121_IF_A_T4T4_WS.wav', 'path': 'resources/audio/IF/121_IF_A_T4T4_WS.wav'},
    {'name': 'resources/audio/IF/311_IF_C_T2T3_MQ.wav', 'path': 'resources/audio/IF/311_IF_C_T2T3_MQ.wav'},
    {'name': 'resources/audio/IF/253_IF_B_T4T4_WQ.wav', 'path': 'resources/audio/IF/253_IF_B_T4T4_WQ.wav'},
    {'name': 'resources/audio/IF/181_IF_B_T2T3_WQ.wav', 'path': 'resources/audio/IF/181_IF_B_T2T3_WQ.wav'},
    {'name': 'resources/audio/IF/156_IF_B_T1T4_FS.wav', 'path': 'resources/audio/IF/156_IF_B_T1T4_FS.wav'},
    {'name': 'resources/audio/IF/140_IF_B_T1T2_FS.wav', 'path': 'resources/audio/IF/140_IF_B_T1T2_FS.wav'},
    {'name': 'resources/audio/IF/206_IF_B_T3T2_IQ.wav', 'path': 'resources/audio/IF/206_IF_B_T3T2_IQ.wav'},
    {'name': 'resources/audio/IF/012_IF_A_T1T2_FS.wav', 'path': 'resources/audio/IF/012_IF_A_T1T2_FS.wav'},
    {'name': 'resources/audio/IF/243_IF_B_T4T3_MS.wav', 'path': 'resources/audio/IF/243_IF_B_T4T3_MS.wav'},
    {'name': 'resources/audio/IF/130_IF_B_T1T1_IS.wav', 'path': 'resources/audio/IF/130_IF_B_T1T1_IS.wav'},
    {'name': 'resources/audio/IF/021_IF_A_T1T3_WQ.wav', 'path': 'resources/audio/IF/021_IF_A_T1T3_WQ.wav'},
    {'name': 'resources/audio/IF/069_IF_A_T3T1_WQ.wav', 'path': 'resources/audio/IF/069_IF_A_T3T1_WQ.wav'},
    {'name': 'resources/audio/IF/321_IF_C_T3T1_WS.wav', 'path': 'resources/audio/IF/321_IF_C_T3T1_WS.wav'},
    {'name': 'resources/audio/IF/221_IF_B_T3T4_WQ.wav', 'path': 'resources/audio/IF/221_IF_B_T3T4_WQ.wav'},
    {'name': 'resources/audio/IF/151_IF_B_T1T3_MQ.wav', 'path': 'resources/audio/IF/151_IF_B_T1T3_MQ.wav'},
    {'name': 'resources/audio/IF/294_IF_C_T2T1_IQ.wav', 'path': 'resources/audio/IF/294_IF_C_T2T1_IQ.wav'},
    {'name': 'resources/audio/IF/508_IF_D_T4T4_FS.wav', 'path': 'resources/audio/IF/508_IF_D_T4T4_FS.wav'},
    {'name': 'resources/audio/IF/411_IF_D_T1T4_MS.wav', 'path': 'resources/audio/IF/411_IF_D_T1T4_MS.wav'},
    {'name': 'resources/audio/IF/456_IF_D_T3T1_FQ.wav', 'path': 'resources/audio/IF/456_IF_D_T3T1_FQ.wav'},
    {'name': 'resources/audio/IF/150_IF_B_T1T3_IQ.wav', 'path': 'resources/audio/IF/150_IF_B_T1T3_IQ.wav'},
    {'name': 'resources/audio/IF/065_IF_A_T3T1_WS.wav', 'path': 'resources/audio/IF/065_IF_A_T3T1_WS.wav'},
    {'name': 'resources/audio/IF/207_IF_B_T3T2_MQ.wav', 'path': 'resources/audio/IF/207_IF_B_T3T2_MQ.wav'},
    {'name': 'resources/audio/IF/393_IF_D_T1T2_WS.wav', 'path': 'resources/audio/IF/393_IF_D_T1T2_WS.wav'},
    {'name': 'resources/audio/IF/188_IF_B_T2T4_FS.wav', 'path': 'resources/audio/IF/188_IF_B_T2T4_FS.wav'},
    {'name': 'resources/audio/IF/367_IF_C_T4T2_MQ.wav', 'path': 'resources/audio/IF/367_IF_C_T4T2_MQ.wav'},
    {'name': 'resources/audio/IF/236_IF_B_T4T2_FS.wav', 'path': 'resources/audio/IF/236_IF_B_T4T2_FS.wav'},
    {'name': 'resources/audio/IF/303_IF_C_T2T2_MQ.wav', 'path': 'resources/audio/IF/303_IF_C_T2T2_MQ.wav'},
    {'name': 'resources/audio/IF/472_IF_D_T3T3_FQ.wav', 'path': 'resources/audio/IF/472_IF_D_T3T3_FQ.wav'},
    {'name': 'resources/audio/IF/480_IF_D_T3T4_FQ.wav', 'path': 'resources/audio/IF/480_IF_D_T3T4_FQ.wav'},
    {'name': 'resources/audio/IF/282_IF_C_T1T4_IS.wav', 'path': 'resources/audio/IF/282_IF_C_T1T4_IS.wav'},
    {'name': 'resources/audio/IF/417_IF_D_T2T1_WS.wav', 'path': 'resources/audio/IF/417_IF_D_T2T1_WS.wav'},
    {'name': 'resources/audio/IF/228_IF_B_T4T1_FS.wav', 'path': 'resources/audio/IF/228_IF_B_T4T1_FS.wav'},
    {'name': 'resources/audio/IF/149_IF_B_T1T3_WQ.wav', 'path': 'resources/audio/IF/149_IF_B_T1T3_WQ.wav'},
    {'name': 'resources/audio/IF/310_IF_C_T2T3_IQ.wav', 'path': 'resources/audio/IF/310_IF_C_T2T3_IQ.wav'},
    {'name': 'resources/audio/IF/275_IF_C_T1T3_MS.wav', 'path': 'resources/audio/IF/275_IF_C_T1T3_MS.wav'},
    {'name': 'resources/audio/IF/097_IF_A_T4T1_WS.wav', 'path': 'resources/audio/IF/097_IF_A_T4T1_WS.wav'},
    {'name': 'resources/audio/IF/040_IF_A_T2T1_FQ.wav', 'path': 'resources/audio/IF/040_IF_A_T2T1_FQ.wav'},
    {'name': 'resources/audio/IF/010_IF_A_T1T2_IS.wav', 'path': 'resources/audio/IF/010_IF_A_T1T2_IS.wav'},
    {'name': 'resources/audio/IF/266_IF_C_T1T2_IS.wav', 'path': 'resources/audio/IF/266_IF_C_T1T2_IS.wav'},
    {'name': 'resources/audio/IF/473_IF_D_T3T4_WS.wav', 'path': 'resources/audio/IF/473_IF_D_T3T4_WS.wav'},
    {'name': 'resources/audio/IF/119_IF_A_T4T3_MQ.wav', 'path': 'resources/audio/IF/119_IF_A_T4T3_MQ.wav'},
    {'name': 'resources/audio/IF/427_IF_D_T2T2_MS.wav', 'path': 'resources/audio/IF/427_IF_D_T2T2_MS.wav'},
    {'name': 'resources/audio/IF/506_IF_D_T4T4_IS.wav', 'path': 'resources/audio/IF/506_IF_D_T4T4_IS.wav'},
    {'name': 'resources/audio/IF/144_IF_B_T1T2_FQ.wav', 'path': 'resources/audio/IF/144_IF_B_T1T2_FQ.wav'},
    {'name': 'resources/audio/IF/161_IF_B_T2T1_WS.wav', 'path': 'resources/audio/IF/161_IF_B_T2T1_WS.wav'},
    {'name': 'resources/audio/IF/042_IF_A_T2T2_IS.wav', 'path': 'resources/audio/IF/042_IF_A_T2T2_IS.wav'},
    {'name': 'resources/audio/IF/325_IF_C_T3T1_WQ.wav', 'path': 'resources/audio/IF/325_IF_C_T3T1_WQ.wav'},
    {'name': 'resources/audio/IF/233_IF_B_T4T2_WS.wav', 'path': 'resources/audio/IF/233_IF_B_T4T2_WS.wav'},
    {'name': 'resources/audio/IF/167_IF_B_T2T1_MQ.wav', 'path': 'resources/audio/IF/167_IF_B_T2T1_MQ.wav'},
    {'name': 'resources/audio/IF/327_IF_C_T3T1_MQ.wav', 'path': 'resources/audio/IF/327_IF_C_T3T1_MQ.wav'},
    {'name': 'resources/audio/IF/068_IF_A_T3T1_FS.wav', 'path': 'resources/audio/IF/068_IF_A_T3T1_FS.wav'},
    {'name': 'resources/audio/IF/176_IF_B_T2T2_FQ.wav', 'path': 'resources/audio/IF/176_IF_B_T2T2_FQ.wav'},
    {'name': 'resources/audio/IF/218_IF_B_T3T4_IS.wav', 'path': 'resources/audio/IF/218_IF_B_T3T4_IS.wav'},
    {'name': 'resources/audio/IF/423_IF_D_T2T1_MQ.wav', 'path': 'resources/audio/IF/423_IF_D_T2T1_MQ.wav'},
    {'name': 'resources/audio/IF/126_IF_A_T4T4_IQ.wav', 'path': 'resources/audio/IF/126_IF_A_T4T4_IQ.wav'},
    {'name': 'resources/audio/IF/512_IF_D_T4T4_FQ.wav', 'path': 'resources/audio/IF/512_IF_D_T4T4_FQ.wav'},
    {'name': 'resources/audio/IF/131_IF_B_T1T1_MS.wav', 'path': 'resources/audio/IF/131_IF_B_T1T1_MS.wav'},
    {'name': 'resources/audio/IF/044_IF_A_T2T2_FS.wav', 'path': 'resources/audio/IF/044_IF_A_T2T2_FS.wav'},
    {'name': 'resources/audio/IF/457_IF_D_T3T2_WS.wav', 'path': 'resources/audio/IF/457_IF_D_T3T2_WS.wav'},
    {'name': 'resources/audio/IF/189_IF_B_T2T4_WQ.wav', 'path': 'resources/audio/IF/189_IF_B_T2T4_WQ.wav'},
    {'name': 'resources/audio/IF/262_IF_C_T1T1_IQ.wav', 'path': 'resources/audio/IF/262_IF_C_T1T1_IQ.wav'},
    {'name': 'resources/audio/IF/322_IF_C_T3T1_IS.wav', 'path': 'resources/audio/IF/322_IF_C_T3T1_IS.wav'},
    {'name': 'resources/audio/IF/463_IF_D_T3T2_MQ.wav', 'path': 'resources/audio/IF/463_IF_D_T3T2_MQ.wav'},
    {'name': 'resources/audio/IF/381_IF_C_T4T4_WQ.wav', 'path': 'resources/audio/IF/381_IF_C_T4T4_WQ.wav'},
    {'name': 'resources/audio/IF/494_IF_D_T4T2_IQ.wav', 'path': 'resources/audio/IF/494_IF_D_T4T2_IQ.wav'},
    {'name': 'resources/audio/IF/332_IF_C_T3T2_FS.wav', 'path': 'resources/audio/IF/332_IF_C_T3T2_FS.wav'},
    {'name': 'resources/audio/IF/256_IF_B_T4T4_FQ.wav', 'path': 'resources/audio/IF/256_IF_B_T4T4_FQ.wav'},
    {'name': 'resources/audio/IF/493_IF_D_T4T2_WQ.wav', 'path': 'resources/audio/IF/493_IF_D_T4T2_WQ.wav'},
    {'name': 'resources/audio/IF/110_IF_A_T4T2_IQ.wav', 'path': 'resources/audio/IF/110_IF_A_T4T2_IQ.wav'},
    {'name': 'resources/audio/IF/298_IF_C_T2T2_IS.wav', 'path': 'resources/audio/IF/298_IF_C_T2T2_IS.wav'},
    {'name': 'resources/audio/IF/173_IF_B_T2T2_WQ.wav', 'path': 'resources/audio/IF/173_IF_B_T2T2_WQ.wav'},
    {'name': 'resources/audio/IF/505_IF_D_T4T4_WS.wav', 'path': 'resources/audio/IF/505_IF_D_T4T4_WS.wav'},
    {'name': 'resources/audio/IF/487_IF_D_T4T1_MQ.wav', 'path': 'resources/audio/IF/487_IF_D_T4T1_MQ.wav'},
    {'name': 'resources/audio/IF/335_IF_C_T3T2_MQ.wav', 'path': 'resources/audio/IF/335_IF_C_T3T2_MQ.wav'},
    {'name': 'resources/audio/IF/405_IF_D_T1T3_WQ.wav', 'path': 'resources/audio/IF/405_IF_D_T1T3_WQ.wav'},
    {'name': 'resources/audio/IF/049_IF_A_T2T3_WS.wav', 'path': 'resources/audio/IF/049_IF_A_T2T3_WS.wav'},
    {'name': 'resources/audio/IF/453_IF_D_T3T1_WQ.wav', 'path': 'resources/audio/IF/453_IF_D_T3T1_WQ.wav'},
    {'name': 'resources/audio/IF/361_IF_C_T4T2_WS.wav', 'path': 'resources/audio/IF/361_IF_C_T4T2_WS.wav'},
    {'name': 'resources/audio/IF/389_IF_D_T1T1_WQ.wav', 'path': 'resources/audio/IF/389_IF_D_T1T1_WQ.wav'},
    {'name': 'resources/audio/IF/443_IF_D_T2T4_MS.wav', 'path': 'resources/audio/IF/443_IF_D_T2T4_MS.wav'},
    {'name': 'resources/audio/IF/180_IF_B_T2T3_FS.wav', 'path': 'resources/audio/IF/180_IF_B_T2T3_FS.wav'},
    {'name': 'resources/audio/IF/142_IF_B_T1T2_IQ.wav', 'path': 'resources/audio/IF/142_IF_B_T1T2_IQ.wav'},
    {'name': 'resources/audio/IF/014_IF_A_T1T2_IQ.wav', 'path': 'resources/audio/IF/014_IF_A_T1T2_IQ.wav'},
    {'name': 'resources/audio/IF/490_IF_D_T4T2_IS.wav', 'path': 'resources/audio/IF/490_IF_D_T4T2_IS.wav'},
    {'name': 'resources/audio/IF/132_IF_B_T1T1_FS.wav', 'path': 'resources/audio/IF/132_IF_B_T1T1_FS.wav'},
    {'name': 'resources/audio/IF/317_IF_C_T2T4_WQ.wav', 'path': 'resources/audio/IF/317_IF_C_T2T4_WQ.wav'},
    {'name': 'resources/audio/IF/155_IF_B_T1T4_MS.wav', 'path': 'resources/audio/IF/155_IF_B_T1T4_MS.wav'},
    {'name': 'resources/audio/IF/404_IF_D_T1T3_FS.wav', 'path': 'resources/audio/IF/404_IF_D_T1T3_FS.wav'},
    {'name': 'resources/audio/IF/003_IF_A_T1T1_MS.wav', 'path': 'resources/audio/IF/003_IF_A_T1T1_MS.wav'},
    {'name': 'resources/audio/IF/146_IF_B_T1T3_IS.wav', 'path': 'resources/audio/IF/146_IF_B_T1T3_IS.wav'},
    {'name': 'resources/audio/IF/063_IF_A_T2T4_MQ.wav', 'path': 'resources/audio/IF/063_IF_A_T2T4_MQ.wav'},
    {'name': 'resources/audio/IF/299_IF_C_T2T2_MS.wav', 'path': 'resources/audio/IF/299_IF_C_T2T2_MS.wav'},
    {'name': 'resources/audio/IF/410_IF_D_T1T4_IS.wav', 'path': 'resources/audio/IF/410_IF_D_T1T4_IS.wav'},
    {'name': 'resources/audio/IF/301_IF_C_T2T2_WQ.wav', 'path': 'resources/audio/IF/301_IF_C_T2T2_WQ.wav'},
    {'name': 'resources/audio/IF/027_IF_A_T1T4_MS.wav', 'path': 'resources/audio/IF/027_IF_A_T1T4_MS.wav'},
    {'name': 'resources/audio/IF/152_IF_B_T1T3_FQ.wav', 'path': 'resources/audio/IF/152_IF_B_T1T3_FQ.wav'},
    {'name': 'resources/audio/IF/345_IF_C_T3T4_WS.wav', 'path': 'resources/audio/IF/345_IF_C_T3T4_WS.wav'},
    {'name': 'resources/audio/IF/111_IF_A_T4T2_MQ.wav', 'path': 'resources/audio/IF/111_IF_A_T4T2_MQ.wav'},
    {'name': 'resources/audio/IF/467_IF_D_T3T3_MS.wav', 'path': 'resources/audio/IF/467_IF_D_T3T3_MS.wav'},
    {'name': 'resources/audio/IF/036_IF_A_T2T1_FS.wav', 'path': 'resources/audio/IF/036_IF_A_T2T1_FS.wav'},
    {'name': 'resources/audio/IF/320_IF_C_T2T4_FQ.wav', 'path': 'resources/audio/IF/320_IF_C_T2T4_FQ.wav'},
    {'name': 'resources/audio/IF/109_IF_A_T4T2_WQ.wav', 'path': 'resources/audio/IF/109_IF_A_T4T2_WQ.wav'},
    {'name': 'resources/audio/IF/035_IF_A_T2T1_MS.wav', 'path': 'resources/audio/IF/035_IF_A_T2T1_MS.wav'},
    {'name': 'resources/audio/IF/174_IF_B_T2T2_IQ.wav', 'path': 'resources/audio/IF/174_IF_B_T2T2_IQ.wav'},
    {'name': 'resources/audio/IF/342_IF_C_T3T3_IQ.wav', 'path': 'resources/audio/IF/342_IF_C_T3T3_IQ.wav'},
    {'name': 'resources/audio/IF/202_IF_B_T3T2_IS.wav', 'path': 'resources/audio/IF/202_IF_B_T3T2_IS.wav'},
    {'name': 'resources/audio/IF/170_IF_B_T2T2_IS.wav', 'path': 'resources/audio/IF/170_IF_B_T2T2_IS.wav'},
    {'name': 'resources/audio/IF/120_IF_A_T4T3_FQ.wav', 'path': 'resources/audio/IF/120_IF_A_T4T3_FQ.wav'},
    {'name': 'resources/audio/IF/001_IF_A_T1T1_WS.wav', 'path': 'resources/audio/IF/001_IF_A_T1T1_WS.wav'},
    {'name': 'resources/audio/IF/055_IF_A_T2T3_MQ.wav', 'path': 'resources/audio/IF/055_IF_A_T2T3_MQ.wav'},
    {'name': 'resources/audio/IF/165_IF_B_T2T1_WQ.wav', 'path': 'resources/audio/IF/165_IF_B_T2T1_WQ.wav'},
    {'name': 'resources/audio/IF/425_IF_D_T2T2_WS.wav', 'path': 'resources/audio/IF/425_IF_D_T2T2_WS.wav'},
    {'name': 'resources/audio/IF/047_IF_A_T2T2_MQ.wav', 'path': 'resources/audio/IF/047_IF_A_T2T2_MQ.wav'},
    {'name': 'resources/audio/IF/497_IF_D_T4T3_WS.wav', 'path': 'resources/audio/IF/497_IF_D_T4T3_WS.wav'},
    {'name': 'resources/audio/IF/477_IF_D_T3T4_WQ.wav', 'path': 'resources/audio/IF/477_IF_D_T3T4_WQ.wav'},
    {'name': 'resources/audio/IF/028_IF_A_T1T4_FS.wav', 'path': 'resources/audio/IF/028_IF_A_T1T4_FS.wav'},
    {'name': 'resources/audio/IF/374_IF_C_T4T3_IQ.wav', 'path': 'resources/audio/IF/374_IF_C_T4T3_IQ.wav'},
    {'name': 'resources/audio/IF/379_IF_C_T4T4_MS.wav', 'path': 'resources/audio/IF/379_IF_C_T4T4_MS.wav'},
    {'name': 'resources/audio/IF/313_IF_C_T2T4_WS.wav', 'path': 'resources/audio/IF/313_IF_C_T2T4_WS.wav'},
    {'name': 'resources/audio/IF/296_IF_C_T2T1_FQ.wav', 'path': 'resources/audio/IF/296_IF_C_T2T1_FQ.wav'},
    {'name': 'resources/audio/IF/384_IF_C_T4T4_FQ.wav', 'path': 'resources/audio/IF/384_IF_C_T4T4_FQ.wav'},
    {'name': 'resources/audio/IF/081_IF_A_T3T3_WS.wav', 'path': 'resources/audio/IF/081_IF_A_T3T3_WS.wav'},
    {'name': 'resources/audio/IF/390_IF_D_T1T1_IQ.wav', 'path': 'resources/audio/IF/390_IF_D_T1T1_IQ.wav'},
    {'name': 'resources/audio/IF/288_IF_C_T1T4_FQ.wav', 'path': 'resources/audio/IF/288_IF_C_T1T4_FQ.wav'},
    {'name': 'resources/audio/IF/092_IF_A_T3T4_FS.wav', 'path': 'resources/audio/IF/092_IF_A_T3T4_FS.wav'},
    {'name': 'resources/audio/IF/403_IF_D_T1T3_MS.wav', 'path': 'resources/audio/IF/403_IF_D_T1T3_MS.wav'},
    {'name': 'resources/audio/IF/430_IF_D_T2T2_IQ.wav', 'path': 'resources/audio/IF/430_IF_D_T2T2_IQ.wav'},
    {'name': 'resources/audio/IF/375_IF_C_T4T3_MQ.wav', 'path': 'resources/audio/IF/375_IF_C_T4T3_MQ.wav'},
    {'name': 'resources/audio/IF/263_IF_C_T1T1_MQ.wav', 'path': 'resources/audio/IF/263_IF_C_T1T1_MQ.wav'},
    {'name': 'resources/audio/IF/465_IF_D_T3T3_WS.wav', 'path': 'resources/audio/IF/465_IF_D_T3T3_WS.wav'},
    {'name': 'resources/audio/IF/421_IF_D_T2T1_WQ.wav', 'path': 'resources/audio/IF/421_IF_D_T2T1_WQ.wav'},
    {'name': 'resources/audio/IF/269_IF_C_T1T2_WQ.wav', 'path': 'resources/audio/IF/269_IF_C_T1T2_WQ.wav'},
    {'name': 'resources/audio/IF/245_IF_B_T4T3_WQ.wav', 'path': 'resources/audio/IF/245_IF_B_T4T3_WQ.wav'},
    {'name': 'resources/audio/IF/066_IF_A_T3T1_IS.wav', 'path': 'resources/audio/IF/066_IF_A_T3T1_IS.wav'},
    {'name': 'resources/audio/IF/413_IF_D_T1T4_WQ.wav', 'path': 'resources/audio/IF/413_IF_D_T1T4_WQ.wav'},
    {'name': 'resources/audio/IF/488_IF_D_T4T1_FQ.wav', 'path': 'resources/audio/IF/488_IF_D_T4T1_FQ.wav'},
    {'name': 'resources/audio/IF/492_IF_D_T4T2_FS.wav', 'path': 'resources/audio/IF/492_IF_D_T4T2_FS.wav'},
    {'name': 'resources/audio/IF/358_IF_C_T4T1_IQ.wav', 'path': 'resources/audio/IF/358_IF_C_T4T1_IQ.wav'},
    {'name': 'resources/audio/IF/274_IF_C_T1T3_IS.wav', 'path': 'resources/audio/IF/274_IF_C_T1T3_IS.wav'},
    {'name': 'resources/audio/IF/362_IF_C_T4T2_IS.wav', 'path': 'resources/audio/IF/362_IF_C_T4T2_IS.wav'},
    {'name': 'resources/audio/IF/059_IF_A_T2T4_MS.wav', 'path': 'resources/audio/IF/059_IF_A_T2T4_MS.wav'},
    {'name': 'resources/audio/IF/125_IF_A_T4T4_WQ.wav', 'path': 'resources/audio/IF/125_IF_A_T4T4_WQ.wav'},
    {'name': 'resources/audio/IF/070_IF_A_T3T1_IQ.wav', 'path': 'resources/audio/IF/070_IF_A_T3T1_IQ.wav'},
    {'name': 'resources/audio/IF/459_IF_D_T3T2_MS.wav', 'path': 'resources/audio/IF/459_IF_D_T3T2_MS.wav'},
    {'name': 'resources/audio/IF/192_IF_B_T2T4_FQ.wav', 'path': 'resources/audio/IF/192_IF_B_T2T4_FQ.wav'},
    {'name': 'resources/audio/IF/265_IF_C_T1T2_WS.wav', 'path': 'resources/audio/IF/265_IF_C_T1T2_WS.wav'},
    {'name': 'resources/audio/IF/451_IF_D_T3T1_MS.wav', 'path': 'resources/audio/IF/451_IF_D_T3T1_MS.wav'},
    {'name': 'resources/audio/IF/071_IF_A_T3T1_MQ.wav', 'path': 'resources/audio/IF/071_IF_A_T3T1_MQ.wav'},
    {'name': 'resources/audio/IF/129_IF_B_T1T1_WS.wav', 'path': 'resources/audio/IF/129_IF_B_T1T1_WS.wav'},
    {'name': 'resources/audio/IF/122_IF_A_T4T4_IS.wav', 'path': 'resources/audio/IF/122_IF_A_T4T4_IS.wav'},
    {'name': 'resources/audio/IF/279_IF_C_T1T3_MQ.wav', 'path': 'resources/audio/IF/279_IF_C_T1T3_MQ.wav'},
    {'name': 'resources/audio/IF/147_IF_B_T1T3_MS.wav', 'path': 'resources/audio/IF/147_IF_B_T1T3_MS.wav'},
    {'name': 'resources/audio/IF/225_IF_B_T4T1_WS.wav', 'path': 'resources/audio/IF/225_IF_B_T4T1_WS.wav'},
    {'name': 'resources/audio/IF/030_IF_A_T1T4_IQ.wav', 'path': 'resources/audio/IF/030_IF_A_T1T4_IQ.wav'},
    {'name': 'resources/audio/IF/354_IF_C_T4T1_IS.wav', 'path': 'resources/audio/IF/354_IF_C_T4T1_IS.wav'},
    {'name': 'resources/audio/IF/168_IF_B_T2T1_FQ.wav', 'path': 'resources/audio/IF/168_IF_B_T2T1_FQ.wav'},
    {'name': 'resources/audio/IF/240_IF_B_T4T2_FQ.wav', 'path': 'resources/audio/IF/240_IF_B_T4T2_FQ.wav'},
    {'name': 'resources/audio/IF/412_IF_D_T1T4_FS.wav', 'path': 'resources/audio/IF/412_IF_D_T1T4_FS.wav'},
    {'name': 'resources/audio/IF/419_IF_D_T2T1_MS.wav', 'path': 'resources/audio/IF/419_IF_D_T2T1_MS.wav'},
    {'name': 'resources/audio/IF/306_IF_C_T2T3_IS.wav', 'path': 'resources/audio/IF/306_IF_C_T2T3_IS.wav'},
    {'name': 'resources/audio/IF/349_IF_C_T3T4_WQ.wav', 'path': 'resources/audio/IF/349_IF_C_T3T4_WQ.wav'},
    {'name': 'resources/audio/IF/019_IF_A_T1T3_MS.wav', 'path': 'resources/audio/IF/019_IF_A_T1T3_MS.wav'},
    {'name': 'resources/audio/IF/157_IF_B_T1T4_WQ.wav', 'path': 'resources/audio/IF/157_IF_B_T1T4_WQ.wav'},
    {'name': 'resources/audio/IF/286_IF_C_T1T4_IQ.wav', 'path': 'resources/audio/IF/286_IF_C_T1T4_IQ.wav'},
    {'name': 'resources/audio/IF/104_IF_A_T4T1_FQ.wav', 'path': 'resources/audio/IF/104_IF_A_T4T1_FQ.wav'},
    {'name': 'resources/audio/IF/187_IF_B_T2T4_MS.wav', 'path': 'resources/audio/IF/187_IF_B_T2T4_MS.wav'},
    {'name': 'resources/audio/IF/278_IF_C_T1T3_IQ.wav', 'path': 'resources/audio/IF/278_IF_C_T1T3_IQ.wav'},
    {'name': 'resources/audio/IF/235_IF_B_T4T2_MS.wav', 'path': 'resources/audio/IF/235_IF_B_T4T2_MS.wav'},
    {'name': 'resources/audio/IF/387_IF_D_T1T1_MS.wav', 'path': 'resources/audio/IF/387_IF_D_T1T1_MS.wav'},
    {'name': 'resources/audio/IF/032_IF_A_T1T4_FQ.wav', 'path': 'resources/audio/IF/032_IF_A_T1T4_FQ.wav'},
    {'name': 'resources/audio/IF/163_IF_B_T2T1_MS.wav', 'path': 'resources/audio/IF/163_IF_B_T2T1_MS.wav'},
    {'name': 'resources/audio/IF/398_IF_D_T1T2_IQ.wav', 'path': 'resources/audio/IF/398_IF_D_T1T2_IQ.wav'},
    {'name': 'resources/audio/IF/229_IF_B_T4T1_WQ.wav', 'path': 'resources/audio/IF/229_IF_B_T4T1_WQ.wav'},
    {'name': 'resources/audio/IF/373_IF_C_T4T3_WQ.wav', 'path': 'resources/audio/IF/373_IF_C_T4T3_WQ.wav'},
    {'name': 'resources/audio/IF/060_IF_A_T2T4_FS.wav', 'path': 'resources/audio/IF/060_IF_A_T2T4_FS.wav'},
    {'name': 'resources/audio/IF/455_IF_D_T3T1_MQ.wav', 'path': 'resources/audio/IF/455_IF_D_T3T1_MQ.wav'},
    {'name': 'resources/audio/IF/241_IF_B_T4T3_WS.wav', 'path': 'resources/audio/IF/241_IF_B_T4T3_WS.wav'},
    {'name': 'resources/audio/IF/154_IF_B_T1T4_IS.wav', 'path': 'resources/audio/IF/154_IF_B_T1T4_IS.wav'},
    {'name': 'resources/audio/IF/420_IF_D_T2T1_FS.wav', 'path': 'resources/audio/IF/420_IF_D_T2T1_FS.wav'},
    {'name': 'resources/audio/IF/128_IF_A_T4T4_FQ.wav', 'path': 'resources/audio/IF/128_IF_A_T4T4_FQ.wav'},
    {'name': 'resources/audio/IF/007_IF_A_T1T1_MQ.wav', 'path': 'resources/audio/IF/007_IF_A_T1T1_MQ.wav'},
    {'name': 'resources/audio/IF/283_IF_C_T1T4_MS.wav', 'path': 'resources/audio/IF/283_IF_C_T1T4_MS.wav'},
    {'name': 'resources/audio/IF/208_IF_B_T3T2_FQ.wav', 'path': 'resources/audio/IF/208_IF_B_T3T2_FQ.wav'},
    {'name': 'resources/audio/IF/250_IF_B_T4T4_IS.wav', 'path': 'resources/audio/IF/250_IF_B_T4T4_IS.wav'},
    {'name': 'resources/audio/IF/200_IF_B_T3T1_FQ.wav', 'path': 'resources/audio/IF/200_IF_B_T3T1_FQ.wav'},
    {'name': 'resources/audio/IF/148_IF_B_T1T3_FS.wav', 'path': 'resources/audio/IF/148_IF_B_T1T3_FS.wav'},
    {'name': 'resources/audio/IF/264_IF_C_T1T1_FQ.wav', 'path': 'resources/audio/IF/264_IF_C_T1T1_FQ.wav'},
    {'name': 'resources/audio/IF/051_IF_A_T2T3_MS.wav', 'path': 'resources/audio/IF/051_IF_A_T2T3_MS.wav'},
    {'name': 'resources/audio/IF/223_IF_B_T3T4_MQ.wav', 'path': 'resources/audio/IF/223_IF_B_T3T4_MQ.wav'},
    {'name': 'resources/audio/IF/083_IF_A_T3T3_MS.wav', 'path': 'resources/audio/IF/083_IF_A_T3T3_MS.wav'},
    {'name': 'resources/audio/IF/460_IF_D_T3T2_FS.wav', 'path': 'resources/audio/IF/460_IF_D_T3T2_FS.wav'},
    {'name': 'resources/audio/IF/347_IF_C_T3T4_MS.wav', 'path': 'resources/audio/IF/347_IF_C_T3T4_MS.wav'},
    {'name': 'resources/audio/IF/093_IF_A_T3T4_WQ.wav', 'path': 'resources/audio/IF/093_IF_A_T3T4_WQ.wav'},
    {'name': 'resources/audio/IF/364_IF_C_T4T2_FS.wav', 'path': 'resources/audio/IF/364_IF_C_T4T2_FS.wav'},
    {'name': 'resources/audio/IF/217_IF_B_T3T4_WS.wav', 'path': 'resources/audio/IF/217_IF_B_T3T4_WS.wav'},
    {'name': 'resources/audio/IF/232_IF_B_T4T1_FQ.wav', 'path': 'resources/audio/IF/232_IF_B_T4T1_FQ.wav'},
    {'name': 'resources/audio/IF/464_IF_D_T3T2_FQ.wav', 'path': 'resources/audio/IF/464_IF_D_T3T2_FQ.wav'},
    {'name': 'resources/audio/IF/500_IF_D_T4T3_FS.wav', 'path': 'resources/audio/IF/500_IF_D_T4T3_FS.wav'},
    {'name': 'resources/audio/IF/143_IF_B_T1T2_MQ.wav', 'path': 'resources/audio/IF/143_IF_B_T1T2_MQ.wav'},
    {'name': 'resources/audio/IF/281_IF_C_T1T4_WS.wav', 'path': 'resources/audio/IF/281_IF_C_T1T4_WS.wav'},
    {'name': 'resources/audio/IF/344_IF_C_T3T3_FQ.wav', 'path': 'resources/audio/IF/344_IF_C_T3T3_FQ.wav'},
    {'name': 'resources/audio/IF/013_IF_A_T1T2_WQ.wav', 'path': 'resources/audio/IF/013_IF_A_T1T2_WQ.wav'},
    {'name': 'resources/audio/IF/145_IF_B_T1T3_WS.wav', 'path': 'resources/audio/IF/145_IF_B_T1T3_WS.wav'},
    {'name': 'resources/audio/IF/499_IF_D_T4T3_MS.wav', 'path': 'resources/audio/IF/499_IF_D_T4T3_MS.wav'},
    {'name': 'resources/audio/IF/024_IF_A_T1T3_FQ.wav', 'path': 'resources/audio/IF/024_IF_A_T1T3_FQ.wav'},
    {'name': 'resources/audio/IF/204_IF_B_T3T2_FS.wav', 'path': 'resources/audio/IF/204_IF_B_T3T2_FS.wav'},
    {'name': 'resources/audio/IF/470_IF_D_T3T3_IQ.wav', 'path': 'resources/audio/IF/470_IF_D_T3T3_IQ.wav'},
    {'name': 'resources/audio/IF/099_IF_A_T4T1_MS.wav', 'path': 'resources/audio/IF/099_IF_A_T4T1_MS.wav'},
    {'name': 'resources/audio/IF/017_IF_A_T1T3_WS.wav', 'path': 'resources/audio/IF/017_IF_A_T1T3_WS.wav'},
    {'name': 'resources/audio/IF/287_IF_C_T1T4_MQ.wav', 'path': 'resources/audio/IF/287_IF_C_T1T4_MQ.wav'},
    {'name': 'resources/audio/IF/402_IF_D_T1T3_IS.wav', 'path': 'resources/audio/IF/402_IF_D_T1T3_IS.wav'},
    {'name': 'resources/audio/IF/045_IF_A_T2T2_WQ.wav', 'path': 'resources/audio/IF/045_IF_A_T2T2_WQ.wav'},
    {'name': 'resources/audio/IF/234_IF_B_T4T2_IS.wav', 'path': 'resources/audio/IF/234_IF_B_T4T2_IS.wav'},
    {'name': 'resources/audio/IF/016_IF_A_T1T2_FQ.wav', 'path': 'resources/audio/IF/016_IF_A_T1T2_FQ.wav'},
    {'name': 'resources/audio/IF/293_IF_C_T2T1_WQ.wav', 'path': 'resources/audio/IF/293_IF_C_T2T1_WQ.wav'},
    {'name': 'resources/audio/IF/085_IF_A_T3T3_WQ.wav', 'path': 'resources/audio/IF/085_IF_A_T3T3_WQ.wav'},
    {'name': 'resources/audio/IF/073_IF_A_T3T2_WS.wav', 'path': 'resources/audio/IF/073_IF_A_T3T2_WS.wav'},
    {'name': 'resources/list4.csv', 'path': 'resources/list4.csv'},
    {'name': 'resources/audio/IF/335_IF_C_T3T2_MQ.wav', 'path': 'resources/audio/IF/335_IF_C_T3T2_MQ.wav'},
    {'name': 'resources/audio/IF/036_IF_A_T2T1_FS.wav', 'path': 'resources/audio/IF/036_IF_A_T2T1_FS.wav'},
    {'name': 'resources/audio/IF/096_IF_A_T3T4_FQ.wav', 'path': 'resources/audio/IF/096_IF_A_T3T4_FQ.wav'},
    {'name': 'resources/audio/IF/267_IF_C_T1T2_MS.wav', 'path': 'resources/audio/IF/267_IF_C_T1T2_MS.wav'},
    {'name': 'resources/audio/IF/395_IF_D_T1T2_MS.wav', 'path': 'resources/audio/IF/395_IF_D_T1T2_MS.wav'},
    {'name': 'resources/audio/IF/178_IF_B_T2T3_IS.wav', 'path': 'resources/audio/IF/178_IF_B_T2T3_IS.wav'},
    {'name': 'resources/audio/IF/501_IF_D_T4T3_WQ.wav', 'path': 'resources/audio/IF/501_IF_D_T4T3_WQ.wav'},
    {'name': 'resources/audio/IF/218_IF_B_T3T4_IS.wav', 'path': 'resources/audio/IF/218_IF_B_T3T4_IS.wav'},
    {'name': 'resources/audio/IF/361_IF_C_T4T2_WS.wav', 'path': 'resources/audio/IF/361_IF_C_T4T2_WS.wav'},
    {'name': 'resources/audio/IF/103_IF_A_T4T1_MQ.wav', 'path': 'resources/audio/IF/103_IF_A_T4T1_MQ.wav'},
    {'name': 'resources/audio/IF/008_IF_A_T1T1_FQ.wav', 'path': 'resources/audio/IF/008_IF_A_T1T1_FQ.wav'},
    {'name': 'resources/audio/IF/511_IF_D_T4T4_MQ.wav', 'path': 'resources/audio/IF/511_IF_D_T4T4_MQ.wav'},
    {'name': 'resources/audio/IF/299_IF_C_T2T2_MS.wav', 'path': 'resources/audio/IF/299_IF_C_T2T2_MS.wav'},
    {'name': 'resources/audio/IF/102_IF_A_T4T1_IQ.wav', 'path': 'resources/audio/IF/102_IF_A_T4T1_IQ.wav'},
    {'name': 'resources/audio/IF/460_IF_D_T3T2_FS.wav', 'path': 'resources/audio/IF/460_IF_D_T3T2_FS.wav'},
    {'name': 'resources/audio/IF/434_IF_D_T2T3_IS.wav', 'path': 'resources/audio/IF/434_IF_D_T2T3_IS.wav'},
    {'name': 'resources/audio/IF/313_IF_C_T2T4_WS.wav', 'path': 'resources/audio/IF/313_IF_C_T2T4_WS.wav'},
    {'name': 'resources/audio/IF/405_IF_D_T1T3_WQ.wav', 'path': 'resources/audio/IF/405_IF_D_T1T3_WQ.wav'},
    {'name': 'resources/audio/IF/475_IF_D_T3T4_MS.wav', 'path': 'resources/audio/IF/475_IF_D_T3T4_MS.wav'},
    {'name': 'resources/audio/IF/105_IF_A_T4T2_WS.wav', 'path': 'resources/audio/IF/105_IF_A_T4T2_WS.wav'},
    {'name': 'resources/audio/IF/003_IF_A_T1T1_MS.wav', 'path': 'resources/audio/IF/003_IF_A_T1T1_MS.wav'},
    {'name': 'resources/audio/IF/462_IF_D_T3T2_IQ.wav', 'path': 'resources/audio/IF/462_IF_D_T3T2_IQ.wav'},
    {'name': 'resources/audio/IF/272_IF_C_T1T2_FQ.wav', 'path': 'resources/audio/IF/272_IF_C_T1T2_FQ.wav'},
    {'name': 'resources/audio/IF/321_IF_C_T3T1_WS.wav', 'path': 'resources/audio/IF/321_IF_C_T3T1_WS.wav'},
    {'name': 'resources/audio/IF/118_IF_A_T4T3_IQ.wav', 'path': 'resources/audio/IF/118_IF_A_T4T3_IQ.wav'},
    {'name': 'resources/audio/IF/084_IF_A_T3T3_FS.wav', 'path': 'resources/audio/IF/084_IF_A_T3T3_FS.wav'},
    {'name': 'resources/audio/IF/424_IF_D_T2T1_FQ.wav', 'path': 'resources/audio/IF/424_IF_D_T2T1_FQ.wav'},
    {'name': 'resources/audio/IF/190_IF_B_T2T4_IQ.wav', 'path': 'resources/audio/IF/190_IF_B_T2T4_IQ.wav'},
    {'name': 'resources/audio/IF/385_IF_D_T1T1_WS.wav', 'path': 'resources/audio/IF/385_IF_D_T1T1_WS.wav'},
    {'name': 'resources/audio/IF/085_IF_A_T3T3_WQ.wav', 'path': 'resources/audio/IF/085_IF_A_T3T3_WQ.wav'},
    {'name': 'resources/audio/IF/349_IF_C_T3T4_WQ.wav', 'path': 'resources/audio/IF/349_IF_C_T3T4_WQ.wav'},
    {'name': 'resources/audio/IF/167_IF_B_T2T1_MQ.wav', 'path': 'resources/audio/IF/167_IF_B_T2T1_MQ.wav'},
    {'name': 'resources/audio/IF/499_IF_D_T4T3_MS.wav', 'path': 'resources/audio/IF/499_IF_D_T4T3_MS.wav'},
    {'name': 'resources/audio/IF/370_IF_C_T4T3_IS.wav', 'path': 'resources/audio/IF/370_IF_C_T4T3_IS.wav'},
    {'name': 'resources/audio/IF/432_IF_D_T2T2_FQ.wav', 'path': 'resources/audio/IF/432_IF_D_T2T2_FQ.wav'},
    {'name': 'resources/audio/IF/284_IF_C_T1T4_FS.wav', 'path': 'resources/audio/IF/284_IF_C_T1T4_FS.wav'},
    {'name': 'resources/audio/IF/162_IF_B_T2T1_IS.wav', 'path': 'resources/audio/IF/162_IF_B_T2T1_IS.wav'},
    {'name': 'resources/audio/IF/507_IF_D_T4T4_MS.wav', 'path': 'resources/audio/IF/507_IF_D_T4T4_MS.wav'},
    {'name': 'resources/audio/IF/469_IF_D_T3T3_WQ.wav', 'path': 'resources/audio/IF/469_IF_D_T3T3_WQ.wav'},
    {'name': 'resources/audio/IF/057_IF_A_T2T4_WS.wav', 'path': 'resources/audio/IF/057_IF_A_T2T4_WS.wav'},
    {'name': 'resources/audio/IF/016_IF_A_T1T2_FQ.wav', 'path': 'resources/audio/IF/016_IF_A_T1T2_FQ.wav'},
    {'name': 'resources/audio/IF/143_IF_B_T1T2_MQ.wav', 'path': 'resources/audio/IF/143_IF_B_T1T2_MQ.wav'},
    {'name': 'resources/audio/IF/051_IF_A_T2T3_MS.wav', 'path': 'resources/audio/IF/051_IF_A_T2T3_MS.wav'},
    {'name': 'resources/audio/IF/455_IF_D_T3T1_MQ.wav', 'path': 'resources/audio/IF/455_IF_D_T3T1_MQ.wav'},
    {'name': 'resources/audio/IF/113_IF_A_T4T3_WS.wav', 'path': 'resources/audio/IF/113_IF_A_T4T3_WS.wav'},
    {'name': 'resources/audio/IF/029_IF_A_T1T4_WQ.wav', 'path': 'resources/audio/IF/029_IF_A_T1T4_WQ.wav'},
    {'name': 'resources/audio/IF/035_IF_A_T2T1_MS.wav', 'path': 'resources/audio/IF/035_IF_A_T2T1_MS.wav'},
    {'name': 'resources/audio/IF/489_IF_D_T4T2_WS.wav', 'path': 'resources/audio/IF/489_IF_D_T4T2_WS.wav'},
    {'name': 'resources/audio/IF/390_IF_D_T1T1_IQ.wav', 'path': 'resources/audio/IF/390_IF_D_T1T1_IQ.wav'},
    {'name': 'resources/audio/IF/364_IF_C_T4T2_FS.wav', 'path': 'resources/audio/IF/364_IF_C_T4T2_FS.wav'},
    {'name': 'resources/audio/IF/421_IF_D_T2T1_WQ.wav', 'path': 'resources/audio/IF/421_IF_D_T2T1_WQ.wav'},
    {'name': 'resources/audio/IF/158_IF_B_T1T4_IQ.wav', 'path': 'resources/audio/IF/158_IF_B_T1T4_IQ.wav'},
    {'name': 'resources/audio/IF/279_IF_C_T1T3_MQ.wav', 'path': 'resources/audio/IF/279_IF_C_T1T3_MQ.wav'},
    {'name': 'resources/audio/IF/028_IF_A_T1T4_FS.wav', 'path': 'resources/audio/IF/028_IF_A_T1T4_FS.wav'},
    {'name': 'resources/audio/IF/047_IF_A_T2T2_MQ.wav', 'path': 'resources/audio/IF/047_IF_A_T2T2_MQ.wav'},
    {'name': 'resources/audio/IF/025_IF_A_T1T4_WS.wav', 'path': 'resources/audio/IF/025_IF_A_T1T4_WS.wav'},
    {'name': 'resources/audio/IF/122_IF_A_T4T4_IS.wav', 'path': 'resources/audio/IF/122_IF_A_T4T4_IS.wav'},
    {'name': 'resources/audio/IF/235_IF_B_T4T2_MS.wav', 'path': 'resources/audio/IF/235_IF_B_T4T2_MS.wav'},
    {'name': 'resources/audio/IF/119_IF_A_T4T3_MQ.wav', 'path': 'resources/audio/IF/119_IF_A_T4T3_MQ.wav'},
    {'name': 'resources/audio/IF/365_IF_C_T4T2_WQ.wav', 'path': 'resources/audio/IF/365_IF_C_T4T2_WQ.wav'},
    {'name': 'resources/audio/IF/215_IF_B_T3T3_MQ.wav', 'path': 'resources/audio/IF/215_IF_B_T3T3_MQ.wav'},
    {'name': 'resources/audio/IF/315_IF_C_T2T4_MS.wav', 'path': 'resources/audio/IF/315_IF_C_T2T4_MS.wav'},
    {'name': 'resources/audio/IF/175_IF_B_T2T2_MQ.wav', 'path': 'resources/audio/IF/175_IF_B_T2T2_MQ.wav'},
    {'name': 'resources/audio/IF/512_IF_D_T4T4_FQ.wav', 'path': 'resources/audio/IF/512_IF_D_T4T4_FQ.wav'},
    {'name': 'resources/audio/IF/373_IF_C_T4T3_WQ.wav', 'path': 'resources/audio/IF/373_IF_C_T4T3_WQ.wav'},
    {'name': 'resources/audio/IF/510_IF_D_T4T4_IQ.wav', 'path': 'resources/audio/IF/510_IF_D_T4T4_IQ.wav'},
    {'name': 'resources/audio/IF/274_IF_C_T1T3_IS.wav', 'path': 'resources/audio/IF/274_IF_C_T1T3_IS.wav'},
    {'name': 'resources/audio/IF/269_IF_C_T1T2_WQ.wav', 'path': 'resources/audio/IF/269_IF_C_T1T2_WQ.wav'},
    {'name': 'resources/audio/IF/416_IF_D_T1T4_FQ.wav', 'path': 'resources/audio/IF/416_IF_D_T1T4_FQ.wav'},
    {'name': 'resources/audio/IF/168_IF_B_T2T1_FQ.wav', 'path': 'resources/audio/IF/168_IF_B_T2T1_FQ.wav'},
    {'name': 'resources/audio/IF/164_IF_B_T2T1_FS.wav', 'path': 'resources/audio/IF/164_IF_B_T2T1_FS.wav'},
    {'name': 'resources/audio/IF/433_IF_D_T2T3_WS.wav', 'path': 'resources/audio/IF/433_IF_D_T2T3_WS.wav'},
    {'name': 'resources/audio/IF/094_IF_A_T3T4_IQ.wav', 'path': 'resources/audio/IF/094_IF_A_T3T4_IQ.wav'},
    {'name': 'resources/audio/IF/273_IF_C_T1T3_WS.wav', 'path': 'resources/audio/IF/273_IF_C_T1T3_WS.wav'},
    {'name': 'resources/audio/IF/318_IF_C_T2T4_IQ.wav', 'path': 'resources/audio/IF/318_IF_C_T2T4_IQ.wav'},
    {'name': 'resources/audio/IF/486_IF_D_T4T1_IQ.wav', 'path': 'resources/audio/IF/486_IF_D_T4T1_IQ.wav'},
    {'name': 'resources/audio/IF/418_IF_D_T2T1_IS.wav', 'path': 'resources/audio/IF/418_IF_D_T2T1_IS.wav'},
    {'name': 'resources/audio/IF/081_IF_A_T3T3_WS.wav', 'path': 'resources/audio/IF/081_IF_A_T3T3_WS.wav'},
    {'name': 'resources/audio/IF/406_IF_D_T1T3_IQ.wav', 'path': 'resources/audio/IF/406_IF_D_T1T3_IQ.wav'},
    {'name': 'resources/audio/IF/187_IF_B_T2T4_MS.wav', 'path': 'resources/audio/IF/187_IF_B_T2T4_MS.wav'},
    {'name': 'resources/audio/IF/050_IF_A_T2T3_IS.wav', 'path': 'resources/audio/IF/050_IF_A_T2T3_IS.wav'},
    {'name': 'resources/audio/IF/338_IF_C_T3T3_IS.wav', 'path': 'resources/audio/IF/338_IF_C_T3T3_IS.wav'},
    {'name': 'resources/audio/IF/070_IF_A_T3T1_IQ.wav', 'path': 'resources/audio/IF/070_IF_A_T3T1_IQ.wav'},
    {'name': 'resources/audio/IF/219_IF_B_T3T4_MS.wav', 'path': 'resources/audio/IF/219_IF_B_T3T4_MS.wav'},
    {'name': 'resources/audio/IF/353_IF_C_T4T1_WS.wav', 'path': 'resources/audio/IF/353_IF_C_T4T1_WS.wav'},
    {'name': 'resources/audio/IF/133_IF_B_T1T1_WQ.wav', 'path': 'resources/audio/IF/133_IF_B_T1T1_WQ.wav'},
    {'name': 'resources/audio/IF/020_IF_A_T1T3_FS.wav', 'path': 'resources/audio/IF/020_IF_A_T1T3_FS.wav'},
    {'name': 'resources/audio/IF/331_IF_C_T3T2_MS.wav', 'path': 'resources/audio/IF/331_IF_C_T3T2_MS.wav'},
    {'name': 'resources/audio/IF/240_IF_B_T4T2_FQ.wav', 'path': 'resources/audio/IF/240_IF_B_T4T2_FQ.wav'},
    {'name': 'resources/audio/IF/392_IF_D_T1T1_FQ.wav', 'path': 'resources/audio/IF/392_IF_D_T1T1_FQ.wav'},
    {'name': 'resources/audio/IF/171_IF_B_T2T2_MS.wav', 'path': 'resources/audio/IF/171_IF_B_T2T2_MS.wav'},
    {'name': 'resources/audio/IF/253_IF_B_T4T4_WQ.wav', 'path': 'resources/audio/IF/253_IF_B_T4T4_WQ.wav'},
    {'name': 'resources/audio/IF/477_IF_D_T3T4_WQ.wav', 'path': 'resources/audio/IF/477_IF_D_T3T4_WQ.wav'},
    {'name': 'resources/audio/IF/251_IF_B_T4T4_MS.wav', 'path': 'resources/audio/IF/251_IF_B_T4T4_MS.wav'},
    {'name': 'resources/audio/IF/049_IF_A_T2T3_WS.wav', 'path': 'resources/audio/IF/049_IF_A_T2T3_WS.wav'},
    {'name': 'resources/audio/IF/165_IF_B_T2T1_WQ.wav', 'path': 'resources/audio/IF/165_IF_B_T2T1_WQ.wav'},
    {'name': 'resources/audio/IF/355_IF_C_T4T1_MS.wav', 'path': 'resources/audio/IF/355_IF_C_T4T1_MS.wav'},
    {'name': 'resources/audio/IF/275_IF_C_T1T3_MS.wav', 'path': 'resources/audio/IF/275_IF_C_T1T3_MS.wav'},
    {'name': 'resources/audio/IF/472_IF_D_T3T3_FQ.wav', 'path': 'resources/audio/IF/472_IF_D_T3T3_FQ.wav'},
    {'name': 'resources/audio/IF/258_IF_C_T1T1_IS.wav', 'path': 'resources/audio/IF/258_IF_C_T1T1_IS.wav'},
    {'name': 'resources/audio/IF/485_IF_D_T4T1_WQ.wav', 'path': 'resources/audio/IF/485_IF_D_T4T1_WQ.wav'},
    {'name': 'resources/audio/IF/238_IF_B_T4T2_IQ.wav', 'path': 'resources/audio/IF/238_IF_B_T4T2_IQ.wav'},
    {'name': 'resources/audio/IF/125_IF_A_T4T4_WQ.wav', 'path': 'resources/audio/IF/125_IF_A_T4T4_WQ.wav'},
    {'name': 'resources/audio/IF/378_IF_C_T4T4_IS.wav', 'path': 'resources/audio/IF/378_IF_C_T4T4_IS.wav'},
    {'name': 'resources/audio/IF/241_IF_B_T4T3_WS.wav', 'path': 'resources/audio/IF/241_IF_B_T4T3_WS.wav'},
    {'name': 'resources/audio/IF/222_IF_B_T3T4_IQ.wav', 'path': 'resources/audio/IF/222_IF_B_T3T4_IQ.wav'},
    {'name': 'resources/audio/IF/491_IF_D_T4T2_MS.wav', 'path': 'resources/audio/IF/491_IF_D_T4T2_MS.wav'},
    {'name': 'resources/audio/IF/360_IF_C_T4T1_FQ.wav', 'path': 'resources/audio/IF/360_IF_C_T4T1_FQ.wav'},
    {'name': 'resources/audio/IF/076_IF_A_T3T2_FS.wav', 'path': 'resources/audio/IF/076_IF_A_T3T2_FS.wav'},
    {'name': 'resources/audio/IF/293_IF_C_T2T1_WQ.wav', 'path': 'resources/audio/IF/293_IF_C_T2T1_WQ.wav'},
    {'name': 'resources/audio/IF/086_IF_A_T3T3_IQ.wav', 'path': 'resources/audio/IF/086_IF_A_T3T3_IQ.wav'},
    {'name': 'resources/audio/IF/247_IF_B_T4T3_MQ.wav', 'path': 'resources/audio/IF/247_IF_B_T4T3_MQ.wav'},
    {'name': 'resources/audio/IF/329_IF_C_T3T2_WS.wav', 'path': 'resources/audio/IF/329_IF_C_T3T2_WS.wav'},
    {'name': 'resources/audio/IF/010_IF_A_T1T2_IS.wav', 'path': 'resources/audio/IF/010_IF_A_T1T2_IS.wav'},
    {'name': 'resources/audio/IF/300_IF_C_T2T2_FS.wav', 'path': 'resources/audio/IF/300_IF_C_T2T2_FS.wav'},
    {'name': 'resources/audio/IF/183_IF_B_T2T3_MQ.wav', 'path': 'resources/audio/IF/183_IF_B_T2T3_MQ.wav'},
    {'name': 'resources/audio/IF/242_IF_B_T4T3_IS.wav', 'path': 'resources/audio/IF/242_IF_B_T4T3_IS.wav'},
    {'name': 'resources/audio/IF/127_IF_A_T4T4_MQ.wav', 'path': 'resources/audio/IF/127_IF_A_T4T4_MQ.wav'},
    {'name': 'resources/audio/IF/494_IF_D_T4T2_IQ.wav', 'path': 'resources/audio/IF/494_IF_D_T4T2_IQ.wav'},
    {'name': 'resources/audio/IF/001_IF_A_T1T1_WS.wav', 'path': 'resources/audio/IF/001_IF_A_T1T1_WS.wav'},
    {'name': 'resources/audio/IF/002_IF_A_T1T1_IS.wav', 'path': 'resources/audio/IF/002_IF_A_T1T1_IS.wav'},
    {'name': 'resources/audio/IF/054_IF_A_T2T3_IQ.wav', 'path': 'resources/audio/IF/054_IF_A_T2T3_IQ.wav'},
    {'name': 'resources/audio/IF/382_IF_C_T4T4_IQ.wav', 'path': 'resources/audio/IF/382_IF_C_T4T4_IQ.wav'},
    {'name': 'resources/audio/IF/115_IF_A_T4T3_MS.wav', 'path': 'resources/audio/IF/115_IF_A_T4T3_MS.wav'},
    {'name': 'resources/audio/IF/104_IF_A_T4T1_FQ.wav', 'path': 'resources/audio/IF/104_IF_A_T4T1_FQ.wav'},
    {'name': 'resources/audio/IF/487_IF_D_T4T1_MQ.wav', 'path': 'resources/audio/IF/487_IF_D_T4T1_MQ.wav'},
    {'name': 'resources/audio/IF/283_IF_C_T1T4_MS.wav', 'path': 'resources/audio/IF/283_IF_C_T1T4_MS.wav'},
    {'name': 'resources/audio/IF/386_IF_D_T1T1_IS.wav', 'path': 'resources/audio/IF/386_IF_D_T1T1_IS.wav'},
    {'name': 'resources/audio/IF/108_IF_A_T4T2_FS.wav', 'path': 'resources/audio/IF/108_IF_A_T4T2_FS.wav'},
    {'name': 'resources/audio/IF/101_IF_A_T4T1_WQ.wav', 'path': 'resources/audio/IF/101_IF_A_T4T1_WQ.wav'},
    {'name': 'resources/audio/IF/055_IF_A_T2T3_MQ.wav', 'path': 'resources/audio/IF/055_IF_A_T2T3_MQ.wav'},
    {'name': 'resources/audio/IF/146_IF_B_T1T3_IS.wav', 'path': 'resources/audio/IF/146_IF_B_T1T3_IS.wav'},
    {'name': 'resources/audio/IF/399_IF_D_T1T2_MQ.wav', 'path': 'resources/audio/IF/399_IF_D_T1T2_MQ.wav'},
    {'name': 'resources/audio/IF/493_IF_D_T4T2_WQ.wav', 'path': 'resources/audio/IF/493_IF_D_T4T2_WQ.wav'},
    {'name': 'resources/audio/IF/388_IF_D_T1T1_FS.wav', 'path': 'resources/audio/IF/388_IF_D_T1T1_FS.wav'},
    {'name': 'resources/audio/IF/053_IF_A_T2T3_WQ.wav', 'path': 'resources/audio/IF/053_IF_A_T2T3_WQ.wav'},
    {'name': 'resources/audio/IF/172_IF_B_T2T2_FS.wav', 'path': 'resources/audio/IF/172_IF_B_T2T2_FS.wav'},
    {'name': 'resources/audio/IF/265_IF_C_T1T2_WS.wav', 'path': 'resources/audio/IF/265_IF_C_T1T2_WS.wav'},
    {'name': 'resources/audio/IF/278_IF_C_T1T3_IQ.wav', 'path': 'resources/audio/IF/278_IF_C_T1T3_IQ.wav'},
    {'name': 'resources/audio/IF/073_IF_A_T3T2_WS.wav', 'path': 'resources/audio/IF/073_IF_A_T3T2_WS.wav'},
    {'name': 'resources/audio/IF/157_IF_B_T1T4_WQ.wav', 'path': 'resources/audio/IF/157_IF_B_T1T4_WQ.wav'},
    {'name': 'resources/audio/IF/221_IF_B_T3T4_WQ.wav', 'path': 'resources/audio/IF/221_IF_B_T3T4_WQ.wav'},
    {'name': 'resources/audio/IF/473_IF_D_T3T4_WS.wav', 'path': 'resources/audio/IF/473_IF_D_T3T4_WS.wav'},
    {'name': 'resources/audio/IF/344_IF_C_T3T3_FQ.wav', 'path': 'resources/audio/IF/344_IF_C_T3T3_FQ.wav'},
    {'name': 'resources/audio/IF/481_IF_D_T4T1_WS.wav', 'path': 'resources/audio/IF/481_IF_D_T4T1_WS.wav'},
    {'name': 'resources/audio/IF/260_IF_C_T1T1_FS.wav', 'path': 'resources/audio/IF/260_IF_C_T1T1_FS.wav'},
    {'name': 'resources/audio/IF/431_IF_D_T2T2_MQ.wav', 'path': 'resources/audio/IF/431_IF_D_T2T2_MQ.wav'},
    {'name': 'resources/audio/IF/496_IF_D_T4T2_FQ.wav', 'path': 'resources/audio/IF/496_IF_D_T4T2_FQ.wav'},
    {'name': 'resources/audio/IF/319_IF_C_T2T4_MQ.wav', 'path': 'resources/audio/IF/319_IF_C_T2T4_MQ.wav'},
    {'name': 'resources/audio/IF/404_IF_D_T1T3_FS.wav', 'path': 'resources/audio/IF/404_IF_D_T1T3_FS.wav'},
    {'name': 'resources/audio/IF/271_IF_C_T1T2_MQ.wav', 'path': 'resources/audio/IF/271_IF_C_T1T2_MQ.wav'},
    {'name': 'resources/audio/IF/234_IF_B_T4T2_IS.wav', 'path': 'resources/audio/IF/234_IF_B_T4T2_IS.wav'},
    {'name': 'resources/audio/IF/116_IF_A_T4T3_FS.wav', 'path': 'resources/audio/IF/116_IF_A_T4T3_FS.wav'},
    {'name': 'resources/audio/IF/034_IF_A_T2T1_IS.wav', 'path': 'resources/audio/IF/034_IF_A_T2T1_IS.wav'},
    {'name': 'resources/audio/IF/037_IF_A_T2T1_WQ.wav', 'path': 'resources/audio/IF/037_IF_A_T2T1_WQ.wav'},
    {'name': 'resources/audio/IF/503_IF_D_T4T3_MQ.wav', 'path': 'resources/audio/IF/503_IF_D_T4T3_MQ.wav'},
    {'name': 'resources/audio/IF/139_IF_B_T1T2_MS.wav', 'path': 'resources/audio/IF/139_IF_B_T1T2_MS.wav'},
    {'name': 'resources/audio/IF/327_IF_C_T3T1_MQ.wav', 'path': 'resources/audio/IF/327_IF_C_T3T1_MQ.wav'},
    {'name': 'resources/audio/IF/298_IF_C_T2T2_IS.wav', 'path': 'resources/audio/IF/298_IF_C_T2T2_IS.wav'},
    {'name': 'resources/audio/IF/352_IF_C_T3T4_FQ.wav', 'path': 'resources/audio/IF/352_IF_C_T3T4_FQ.wav'},
    {'name': 'resources/audio/IF/155_IF_B_T1T4_MS.wav', 'path': 'resources/audio/IF/155_IF_B_T1T4_MS.wav'},
    {'name': 'resources/audio/IF/225_IF_B_T4T1_WS.wav', 'path': 'resources/audio/IF/225_IF_B_T4T1_WS.wav'},
    {'name': 'resources/audio/IF/083_IF_A_T3T3_MS.wav', 'path': 'resources/audio/IF/083_IF_A_T3T3_MS.wav'},
    {'name': 'resources/audio/IF/197_IF_B_T3T1_WQ.wav', 'path': 'resources/audio/IF/197_IF_B_T3T1_WQ.wav'},
    {'name': 'resources/audio/IF/024_IF_A_T1T3_FQ.wav', 'path': 'resources/audio/IF/024_IF_A_T1T3_FQ.wav'},
    {'name': 'resources/audio/IF/427_IF_D_T2T2_MS.wav', 'path': 'resources/audio/IF/427_IF_D_T2T2_MS.wav'},
    {'name': 'resources/audio/IF/439_IF_D_T2T3_MQ.wav', 'path': 'resources/audio/IF/439_IF_D_T2T3_MQ.wav'},
    {'name': 'resources/audio/IF/276_IF_C_T1T3_FS.wav', 'path': 'resources/audio/IF/276_IF_C_T1T3_FS.wav'},
    {'name': 'resources/audio/IF/142_IF_B_T1T2_IQ.wav', 'path': 'resources/audio/IF/142_IF_B_T1T2_IQ.wav'},
    {'name': 'resources/audio/IF/211_IF_B_T3T3_MS.wav', 'path': 'resources/audio/IF/211_IF_B_T3T3_MS.wav'},
    {'name': 'resources/audio/IF/196_IF_B_T3T1_FS.wav', 'path': 'resources/audio/IF/196_IF_B_T3T1_FS.wav'},
    {'name': 'resources/audio/IF/046_IF_A_T2T2_IQ.wav', 'path': 'resources/audio/IF/046_IF_A_T2T2_IQ.wav'},
    {'name': 'resources/audio/IF/290_IF_C_T2T1_IS.wav', 'path': 'resources/audio/IF/290_IF_C_T2T1_IS.wav'},
    {'name': 'resources/audio/IF/429_IF_D_T2T2_WQ.wav', 'path': 'resources/audio/IF/429_IF_D_T2T2_WQ.wav'},
    {'name': 'resources/audio/IF/179_IF_B_T2T3_MS.wav', 'path': 'resources/audio/IF/179_IF_B_T2T3_MS.wav'},
    {'name': 'resources/audio/IF/250_IF_B_T4T4_IS.wav', 'path': 'resources/audio/IF/250_IF_B_T4T4_IS.wav'},
    {'name': 'resources/audio/IF/163_IF_B_T2T1_MS.wav', 'path': 'resources/audio/IF/163_IF_B_T2T1_MS.wav'},
    {'name': 'resources/audio/IF/112_IF_A_T4T2_FQ.wav', 'path': 'resources/audio/IF/112_IF_A_T4T2_FQ.wav'},
    {'name': 'resources/audio/IF/189_IF_B_T2T4_WQ.wav', 'path': 'resources/audio/IF/189_IF_B_T2T4_WQ.wav'},
    {'name': 'resources/audio/IF/301_IF_C_T2T2_WQ.wav', 'path': 'resources/audio/IF/301_IF_C_T2T2_WQ.wav'},
    {'name': 'resources/audio/IF/106_IF_A_T4T2_IS.wav', 'path': 'resources/audio/IF/106_IF_A_T4T2_IS.wav'},
    {'name': 'resources/audio/IF/039_IF_A_T2T1_MQ.wav', 'path': 'resources/audio/IF/039_IF_A_T2T1_MQ.wav'},
    {'name': 'resources/audio/IF/303_IF_C_T2T2_MQ.wav', 'path': 'resources/audio/IF/303_IF_C_T2T2_MQ.wav'},
    {'name': 'resources/audio/IF/228_IF_B_T4T1_FS.wav', 'path': 'resources/audio/IF/228_IF_B_T4T1_FS.wav'},
    {'name': 'resources/audio/IF/488_IF_D_T4T1_FQ.wav', 'path': 'resources/audio/IF/488_IF_D_T4T1_FQ.wav'},
    {'name': 'resources/audio/IF/452_IF_D_T3T1_FS.wav', 'path': 'resources/audio/IF/452_IF_D_T3T1_FS.wav'},
    {'name': 'resources/audio/IF/306_IF_C_T2T3_IS.wav', 'path': 'resources/audio/IF/306_IF_C_T2T3_IS.wav'},
    {'name': 'resources/audio/IF/023_IF_A_T1T3_MQ.wav', 'path': 'resources/audio/IF/023_IF_A_T1T3_MQ.wav'},
    {'name': 'resources/audio/IF/289_IF_C_T2T1_WS.wav', 'path': 'resources/audio/IF/289_IF_C_T2T1_WS.wav'},
    {'name': 'resources/audio/IF/239_IF_B_T4T2_MQ.wav', 'path': 'resources/audio/IF/239_IF_B_T4T2_MQ.wav'},
    {'name': 'resources/audio/IF/145_IF_B_T1T3_WS.wav', 'path': 'resources/audio/IF/145_IF_B_T1T3_WS.wav'},
    {'name': 'resources/audio/IF/296_IF_C_T2T1_FQ.wav', 'path': 'resources/audio/IF/296_IF_C_T2T1_FQ.wav'},
    {'name': 'resources/audio/IF/062_IF_A_T2T4_IQ.wav', 'path': 'resources/audio/IF/062_IF_A_T2T4_IQ.wav'},
    {'name': 'resources/audio/IF/129_IF_B_T1T1_WS.wav', 'path': 'resources/audio/IF/129_IF_B_T1T1_WS.wav'},
    {'name': 'resources/audio/IF/117_IF_A_T4T3_WQ.wav', 'path': 'resources/audio/IF/117_IF_A_T4T3_WQ.wav'},
    {'name': 'resources/audio/IF/426_IF_D_T2T2_IS.wav', 'path': 'resources/audio/IF/426_IF_D_T2T2_IS.wav'},
    {'name': 'resources/audio/IF/341_IF_C_T3T3_WQ.wav', 'path': 'resources/audio/IF/341_IF_C_T3T3_WQ.wav'},
    {'name': 'resources/audio/IF/277_IF_C_T1T3_WQ.wav', 'path': 'resources/audio/IF/277_IF_C_T1T3_WQ.wav'},
    {'name': 'resources/audio/IF/068_IF_A_T3T1_FS.wav', 'path': 'resources/audio/IF/068_IF_A_T3T1_FS.wav'},
    {'name': 'resources/audio/IF/407_IF_D_T1T3_MQ.wav', 'path': 'resources/audio/IF/407_IF_D_T1T3_MQ.wav'},
    {'name': 'resources/audio/IF/372_IF_C_T4T3_FS.wav', 'path': 'resources/audio/IF/372_IF_C_T4T3_FS.wav'},
    {'name': 'resources/audio/IF/393_IF_D_T1T2_WS.wav', 'path': 'resources/audio/IF/393_IF_D_T1T2_WS.wav'},
    {'name': 'resources/audio/IF/089_IF_A_T3T4_WS.wav', 'path': 'resources/audio/IF/089_IF_A_T3T4_WS.wav'},
    {'name': 'resources/audio/IF/013_IF_A_T1T2_WQ.wav', 'path': 'resources/audio/IF/013_IF_A_T1T2_WQ.wav'},
    {'name': 'resources/audio/IF/202_IF_B_T3T2_IS.wav', 'path': 'resources/audio/IF/202_IF_B_T3T2_IS.wav'},
    {'name': 'resources/audio/IF/417_IF_D_T2T1_WS.wav', 'path': 'resources/audio/IF/417_IF_D_T2T1_WS.wav'},
    {'name': 'resources/audio/IF/374_IF_C_T4T3_IQ.wav', 'path': 'resources/audio/IF/374_IF_C_T4T3_IQ.wav'},
    {'name': 'resources/audio/IF/210_IF_B_T3T3_IS.wav', 'path': 'resources/audio/IF/210_IF_B_T3T3_IS.wav'},
    {'name': 'resources/audio/IF/099_IF_A_T4T1_MS.wav', 'path': 'resources/audio/IF/099_IF_A_T4T1_MS.wav'},
    {'name': 'resources/audio/IF/479_IF_D_T3T4_MQ.wav', 'path': 'resources/audio/IF/479_IF_D_T3T4_MQ.wav'},
    {'name': 'resources/audio/IF/022_IF_A_T1T3_IQ.wav', 'path': 'resources/audio/IF/022_IF_A_T1T3_IQ.wav'},
    {'name': 'resources/audio/IF/093_IF_A_T3T4_WQ.wav', 'path': 'resources/audio/IF/093_IF_A_T3T4_WQ.wav'},
    {'name': 'resources/audio/IF/457_IF_D_T3T2_WS.wav', 'path': 'resources/audio/IF/457_IF_D_T3T2_WS.wav'},
    {'name': 'resources/audio/IF/038_IF_A_T2T1_IQ.wav', 'path': 'resources/audio/IF/038_IF_A_T2T1_IQ.wav'},
    {'name': 'resources/audio/IF/229_IF_B_T4T1_WQ.wav', 'path': 'resources/audio/IF/229_IF_B_T4T1_WQ.wav'},
    {'name': 'resources/audio/IF/316_IF_C_T2T4_FS.wav', 'path': 'resources/audio/IF/316_IF_C_T2T4_FS.wav'},
    {'name': 'resources/audio/IF/340_IF_C_T3T3_FS.wav', 'path': 'resources/audio/IF/340_IF_C_T3T3_FS.wav'},
    {'name': 'resources/audio/IF/312_IF_C_T2T3_FQ.wav', 'path': 'resources/audio/IF/312_IF_C_T2T3_FQ.wav'},
    {'name': 'resources/audio/IF/342_IF_C_T3T3_IQ.wav', 'path': 'resources/audio/IF/342_IF_C_T3T3_IQ.wav'},
    {'name': 'resources/audio/IF/180_IF_B_T2T3_FS.wav', 'path': 'resources/audio/IF/180_IF_B_T2T3_FS.wav'},
    {'name': 'resources/audio/IF/121_IF_A_T4T4_WS.wav', 'path': 'resources/audio/IF/121_IF_A_T4T4_WS.wav'},
    {'name': 'resources/audio/IF/230_IF_B_T4T1_IQ.wav', 'path': 'resources/audio/IF/230_IF_B_T4T1_IQ.wav'},
    {'name': 'resources/audio/IF/449_IF_D_T3T1_WS.wav', 'path': 'resources/audio/IF/449_IF_D_T3T1_WS.wav'},
    {'name': 'resources/audio/IF/408_IF_D_T1T3_FQ.wav', 'path': 'resources/audio/IF/408_IF_D_T1T3_FQ.wav'},
    {'name': 'resources/audio/IF/482_IF_D_T4T1_IS.wav', 'path': 'resources/audio/IF/482_IF_D_T4T1_IS.wav'},
    {'name': 'resources/audio/IF/307_IF_C_T2T3_MS.wav', 'path': 'resources/audio/IF/307_IF_C_T2T3_MS.wav'},
    {'name': 'resources/audio/IF/078_IF_A_T3T2_IQ.wav', 'path': 'resources/audio/IF/078_IF_A_T3T2_IQ.wav'},
    {'name': 'resources/audio/IF/254_IF_B_T4T4_IQ.wav', 'path': 'resources/audio/IF/254_IF_B_T4T4_IQ.wav'},
    {'name': 'resources/audio/IF/391_IF_D_T1T1_MQ.wav', 'path': 'resources/audio/IF/391_IF_D_T1T1_MQ.wav'},
    {'name': 'resources/audio/IF/033_IF_A_T2T1_WS.wav', 'path': 'resources/audio/IF/033_IF_A_T2T1_WS.wav'},
    {'name': 'resources/audio/IF/237_IF_B_T4T2_WQ.wav', 'path': 'resources/audio/IF/237_IF_B_T4T2_WQ.wav'},
    {'name': 'resources/audio/IF/381_IF_C_T4T4_WQ.wav', 'path': 'resources/audio/IF/381_IF_C_T4T4_WQ.wav'},
    {'name': 'resources/audio/IF/072_IF_A_T3T1_FQ.wav', 'path': 'resources/audio/IF/072_IF_A_T3T1_FQ.wav'},
    {'name': 'resources/audio/IF/348_IF_C_T3T4_FS.wav', 'path': 'resources/audio/IF/348_IF_C_T3T4_FS.wav'},
    {'name': 'resources/audio/IF/114_IF_A_T4T3_IS.wav', 'path': 'resources/audio/IF/114_IF_A_T4T3_IS.wav'},
    {'name': 'resources/audio/IF/151_IF_B_T1T3_MQ.wav', 'path': 'resources/audio/IF/151_IF_B_T1T3_MQ.wav'},
    {'name': 'resources/audio/IF/030_IF_A_T1T4_IQ.wav', 'path': 'resources/audio/IF/030_IF_A_T1T4_IQ.wav'},
    {'name': 'resources/audio/IF/043_IF_A_T2T2_MS.wav', 'path': 'resources/audio/IF/043_IF_A_T2T2_MS.wav'},
    {'name': 'resources/audio/IF/468_IF_D_T3T3_FS.wav', 'path': 'resources/audio/IF/468_IF_D_T3T3_FS.wav'},
    {'name': 'resources/audio/IF/415_IF_D_T1T4_MQ.wav', 'path': 'resources/audio/IF/415_IF_D_T1T4_MQ.wav'},
    {'name': 'resources/audio/IF/041_IF_A_T2T2_WS.wav', 'path': 'resources/audio/IF/041_IF_A_T2T2_WS.wav'},
    {'name': 'resources/audio/IF/444_IF_D_T2T4_FS.wav', 'path': 'resources/audio/IF/444_IF_D_T2T4_FS.wav'},
    {'name': 'resources/audio/IF/357_IF_C_T4T1_WQ.wav', 'path': 'resources/audio/IF/357_IF_C_T4T1_WQ.wav'},
    {'name': 'resources/audio/IF/060_IF_A_T2T4_FS.wav', 'path': 'resources/audio/IF/060_IF_A_T2T4_FS.wav'},
    {'name': 'resources/audio/IF/295_IF_C_T2T1_MQ.wav', 'path': 'resources/audio/IF/295_IF_C_T2T1_MQ.wav'},
    {'name': 'resources/audio/IF/012_IF_A_T1T2_FS.wav', 'path': 'resources/audio/IF/012_IF_A_T1T2_FS.wav'},
    {'name': 'resources/audio/IF/430_IF_D_T2T2_IQ.wav', 'path': 'resources/audio/IF/430_IF_D_T2T2_IQ.wav'},
    {'name': 'resources/audio/IF/497_IF_D_T4T3_WS.wav', 'path': 'resources/audio/IF/497_IF_D_T4T3_WS.wav'},
    {'name': 'resources/audio/IF/498_IF_D_T4T3_IS.wav', 'path': 'resources/audio/IF/498_IF_D_T4T3_IS.wav'},
    {'name': 'resources/audio/IF/014_IF_A_T1T2_IQ.wav', 'path': 'resources/audio/IF/014_IF_A_T1T2_IQ.wav'},
    {'name': 'resources/audio/IF/018_IF_A_T1T3_IS.wav', 'path': 'resources/audio/IF/018_IF_A_T1T3_IS.wav'},
    {'name': 'resources/audio/IF/368_IF_C_T4T2_FQ.wav', 'path': 'resources/audio/IF/368_IF_C_T4T2_FQ.wav'},
    {'name': 'resources/audio/IF/389_IF_D_T1T1_WQ.wav', 'path': 'resources/audio/IF/389_IF_D_T1T1_WQ.wav'},
    {'name': 'resources/audio/IF/506_IF_D_T4T4_IS.wav', 'path': 'resources/audio/IF/506_IF_D_T4T4_IS.wav'},
    {'name': 'resources/audio/IF/461_IF_D_T3T2_WQ.wav', 'path': 'resources/audio/IF/461_IF_D_T3T2_WQ.wav'},
    {'name': 'resources/audio/IF/380_IF_C_T4T4_FS.wav', 'path': 'resources/audio/IF/380_IF_C_T4T4_FS.wav'},
    {'name': 'resources/audio/IF/297_IF_C_T2T2_WS.wav', 'path': 'resources/audio/IF/297_IF_C_T2T2_WS.wav'},
    {'name': 'resources/audio/IF/363_IF_C_T4T2_MS.wav', 'path': 'resources/audio/IF/363_IF_C_T4T2_MS.wav'},
    {'name': 'resources/audio/IF/087_IF_A_T3T3_MQ.wav', 'path': 'resources/audio/IF/087_IF_A_T3T3_MQ.wav'},
    {'name': 'resources/audio/IF/092_IF_A_T3T4_FS.wav', 'path': 'resources/audio/IF/092_IF_A_T3T4_FS.wav'},
    {'name': 'resources/audio/IF/064_IF_A_T2T4_FQ.wav', 'path': 'resources/audio/IF/064_IF_A_T2T4_FQ.wav'},
    {'name': 'resources/audio/IF/153_IF_B_T1T4_WS.wav', 'path': 'resources/audio/IF/153_IF_B_T1T4_WS.wav'},
    {'name': 'resources/audio/IF/248_IF_B_T4T3_FQ.wav', 'path': 'resources/audio/IF/248_IF_B_T4T3_FQ.wav'},
    {'name': 'resources/audio/IF/456_IF_D_T3T1_FQ.wav', 'path': 'resources/audio/IF/456_IF_D_T3T1_FQ.wav'},
    {'name': 'resources/audio/IF/500_IF_D_T4T3_FS.wav', 'path': 'resources/audio/IF/500_IF_D_T4T3_FS.wav'},
    {'name': 'resources/audio/IF/441_IF_D_T2T4_WS.wav', 'path': 'resources/audio/IF/441_IF_D_T2T4_WS.wav'},
    {'name': 'resources/audio/IF/126_IF_A_T4T4_IQ.wav', 'path': 'resources/audio/IF/126_IF_A_T4T4_IQ.wav'},
    {'name': 'resources/audio/IF/233_IF_B_T4T2_WS.wav', 'path': 'resources/audio/IF/233_IF_B_T4T2_WS.wav'},
    {'name': 'resources/audio/IF/061_IF_A_T2T4_WQ.wav', 'path': 'resources/audio/IF/061_IF_A_T2T4_WQ.wav'},
    {'name': 'resources/audio/IF/387_IF_D_T1T1_MS.wav', 'path': 'resources/audio/IF/387_IF_D_T1T1_MS.wav'},
    {'name': 'resources/audio/IF/419_IF_D_T2T1_MS.wav', 'path': 'resources/audio/IF/419_IF_D_T2T1_MS.wav'},
    {'name': 'resources/audio/IF/397_IF_D_T1T2_WQ.wav', 'path': 'resources/audio/IF/397_IF_D_T1T2_WQ.wav'},
    {'name': 'resources/audio/IF/188_IF_B_T2T4_FS.wav', 'path': 'resources/audio/IF/188_IF_B_T2T4_FS.wav'},
    {'name': 'resources/audio/IF/343_IF_C_T3T3_MQ.wav', 'path': 'resources/audio/IF/343_IF_C_T3T3_MQ.wav'},
    {'name': 'resources/audio/IF/147_IF_B_T1T3_MS.wav', 'path': 'resources/audio/IF/147_IF_B_T1T3_MS.wav'},
    {'name': 'resources/audio/IF/075_IF_A_T3T2_MS.wav', 'path': 'resources/audio/IF/075_IF_A_T3T2_MS.wav'},
    {'name': 'resources/audio/IF/285_IF_C_T1T4_WQ.wav', 'path': 'resources/audio/IF/285_IF_C_T1T4_WQ.wav'},
    {'name': 'resources/audio/IF/447_IF_D_T2T4_MQ.wav', 'path': 'resources/audio/IF/447_IF_D_T2T4_MQ.wav'},
    {'name': 'resources/audio/IF/314_IF_C_T2T4_IS.wav', 'path': 'resources/audio/IF/314_IF_C_T2T4_IS.wav'},
    {'name': 'resources/audio/IF/200_IF_B_T3T1_FQ.wav', 'path': 'resources/audio/IF/200_IF_B_T3T1_FQ.wav'},
    {'name': 'resources/audio/IF/394_IF_D_T1T2_IS.wav', 'path': 'resources/audio/IF/394_IF_D_T1T2_IS.wav'},
    {'name': 'resources/audio/IF/128_IF_A_T4T4_FQ.wav', 'path': 'resources/audio/IF/128_IF_A_T4T4_FQ.wav'},
    {'name': 'resources/audio/IF/302_IF_C_T2T2_IQ.wav', 'path': 'resources/audio/IF/302_IF_C_T2T2_IQ.wav'},
    {'name': 'resources/audio/IF/137_IF_B_T1T2_WS.wav', 'path': 'resources/audio/IF/137_IF_B_T1T2_WS.wav'},
    {'name': 'resources/audio/IF/208_IF_B_T3T2_FQ.wav', 'path': 'resources/audio/IF/208_IF_B_T3T2_FQ.wav'},
    {'name': 'resources/audio/IF/483_IF_D_T4T1_MS.wav', 'path': 'resources/audio/IF/483_IF_D_T4T1_MS.wav'},
    {'name': 'resources/audio/IF/109_IF_A_T4T2_WQ.wav', 'path': 'resources/audio/IF/109_IF_A_T4T2_WQ.wav'},
    {'name': 'resources/audio/IF/136_IF_B_T1T1_FQ.wav', 'path': 'resources/audio/IF/136_IF_B_T1T1_FQ.wav'},
    {'name': 'resources/audio/IF/201_IF_B_T3T2_WS.wav', 'path': 'resources/audio/IF/201_IF_B_T3T2_WS.wav'},
    {'name': 'resources/audio/IF/326_IF_C_T3T1_IQ.wav', 'path': 'resources/audio/IF/326_IF_C_T3T1_IQ.wav'},
    {'name': 'resources/audio/IF/471_IF_D_T3T3_MQ.wav', 'path': 'resources/audio/IF/471_IF_D_T3T3_MQ.wav'},
    {'name': 'resources/audio/IF/195_IF_B_T3T1_MS.wav', 'path': 'resources/audio/IF/195_IF_B_T3T1_MS.wav'},
    {'name': 'resources/audio/IF/442_IF_D_T2T4_IS.wav', 'path': 'resources/audio/IF/442_IF_D_T2T4_IS.wav'},
    {'name': 'resources/audio/IF/377_IF_C_T4T4_WS.wav', 'path': 'resources/audio/IF/377_IF_C_T4T4_WS.wav'},
    {'name': 'resources/audio/IF/079_IF_A_T3T2_MQ.wav', 'path': 'resources/audio/IF/079_IF_A_T3T2_MQ.wav'},
    {'name': 'resources/audio/IF/067_IF_A_T3T1_MS.wav', 'path': 'resources/audio/IF/067_IF_A_T3T1_MS.wav'},
    {'name': 'resources/audio/IF/440_IF_D_T2T3_FQ.wav', 'path': 'resources/audio/IF/440_IF_D_T2T3_FQ.wav'},
    {'name': 'resources/audio/IF/042_IF_A_T2T2_IS.wav', 'path': 'resources/audio/IF/042_IF_A_T2T2_IS.wav'},
    {'name': 'resources/audio/IF/206_IF_B_T3T2_IQ.wav', 'path': 'resources/audio/IF/206_IF_B_T3T2_IQ.wav'},
    {'name': 'resources/audio/IF/015_IF_A_T1T2_MQ.wav', 'path': 'resources/audio/IF/015_IF_A_T1T2_MQ.wav'},
    {'name': 'resources/audio/IF/009_IF_A_T1T2_WS.wav', 'path': 'resources/audio/IF/009_IF_A_T1T2_WS.wav'},
    {'name': 'resources/audio/IF/334_IF_C_T3T2_IQ.wav', 'path': 'resources/audio/IF/334_IF_C_T3T2_IQ.wav'},
    {'name': 'resources/audio/IF/367_IF_C_T4T2_MQ.wav', 'path': 'resources/audio/IF/367_IF_C_T4T2_MQ.wav'},
    {'name': 'resources/audio/IF/459_IF_D_T3T2_MS.wav', 'path': 'resources/audio/IF/459_IF_D_T3T2_MS.wav'},
    {'name': 'resources/audio/IF/245_IF_B_T4T3_WQ.wav', 'path': 'resources/audio/IF/245_IF_B_T4T3_WQ.wav'},
    {'name': 'resources/audio/IF/052_IF_A_T2T3_FS.wav', 'path': 'resources/audio/IF/052_IF_A_T2T3_FS.wav'},
    {'name': 'resources/audio/IF/213_IF_B_T3T3_WQ.wav', 'path': 'resources/audio/IF/213_IF_B_T3T3_WQ.wav'},
    {'name': 'resources/audio/IF/149_IF_B_T1T3_WQ.wav', 'path': 'resources/audio/IF/149_IF_B_T1T3_WQ.wav'},
    {'name': 'resources/audio/IF/383_IF_C_T4T4_MQ.wav', 'path': 'resources/audio/IF/383_IF_C_T4T4_MQ.wav'},
    {'name': 'resources/audio/IF/123_IF_A_T4T4_MS.wav', 'path': 'resources/audio/IF/123_IF_A_T4T4_MS.wav'},
    {'name': 'resources/audio/IF/356_IF_C_T4T1_FS.wav', 'path': 'resources/audio/IF/356_IF_C_T4T1_FS.wav'},
    {'name': 'resources/audio/IF/135_IF_B_T1T1_MQ.wav', 'path': 'resources/audio/IF/135_IF_B_T1T1_MQ.wav'},
    {'name': 'resources/audio/IF/451_IF_D_T3T1_MS.wav', 'path': 'resources/audio/IF/451_IF_D_T3T1_MS.wav'},
    {'name': 'resources/audio/IF/232_IF_B_T4T1_FQ.wav', 'path': 'resources/audio/IF/232_IF_B_T4T1_FQ.wav'},
    {'name': 'resources/audio/IF/282_IF_C_T1T4_IS.wav', 'path': 'resources/audio/IF/282_IF_C_T1T4_IS.wav'},
    {'name': 'resources/audio/IF/191_IF_B_T2T4_MQ.wav', 'path': 'resources/audio/IF/191_IF_B_T2T4_MQ.wav'},
    {'name': 'resources/audio/IF/209_IF_B_T3T3_WS.wav', 'path': 'resources/audio/IF/209_IF_B_T3T3_WS.wav'},
    {'name': 'resources/audio/IF/021_IF_A_T1T3_WQ.wav', 'path': 'resources/audio/IF/021_IF_A_T1T3_WQ.wav'},
    {'name': 'resources/audio/IF/435_IF_D_T2T3_MS.wav', 'path': 'resources/audio/IF/435_IF_D_T2T3_MS.wav'},
    {'name': 'resources/audio/IF/185_IF_B_T2T4_WS.wav', 'path': 'resources/audio/IF/185_IF_B_T2T4_WS.wav'},
    {'name': 'resources/audio/IF/448_IF_D_T2T4_FQ.wav', 'path': 'resources/audio/IF/448_IF_D_T2T4_FQ.wav'},
    {'name': 'resources/audio/IF/120_IF_A_T4T3_FQ.wav', 'path': 'resources/audio/IF/120_IF_A_T4T3_FQ.wav'},
    {'name': 'resources/audio/IF/065_IF_A_T3T1_WS.wav', 'path': 'resources/audio/IF/065_IF_A_T3T1_WS.wav'},
    {'name': 'resources/audio/IF/227_IF_B_T4T1_MS.wav', 'path': 'resources/audio/IF/227_IF_B_T4T1_MS.wav'},
    {'name': 'resources/audio/IF/294_IF_C_T2T1_IQ.wav', 'path': 'resources/audio/IF/294_IF_C_T2T1_IQ.wav'},
    {'name': 'resources/audio/IF/091_IF_A_T3T4_MS.wav', 'path': 'resources/audio/IF/091_IF_A_T3T4_MS.wav'},
    {'name': 'resources/audio/IF/436_IF_D_T2T3_FS.wav', 'path': 'resources/audio/IF/436_IF_D_T2T3_FS.wav'},
    {'name': 'resources/audio/IF/384_IF_C_T4T4_FQ.wav', 'path': 'resources/audio/IF/384_IF_C_T4T4_FQ.wav'},
    {'name': 'resources/audio/IF/346_IF_C_T3T4_IS.wav', 'path': 'resources/audio/IF/346_IF_C_T3T4_IS.wav'},
    {'name': 'resources/audio/IF/345_IF_C_T3T4_WS.wav', 'path': 'resources/audio/IF/345_IF_C_T3T4_WS.wav'},
    {'name': 'resources/audio/IF/176_IF_B_T2T2_FQ.wav', 'path': 'resources/audio/IF/176_IF_B_T2T2_FQ.wav'},
    {'name': 'resources/audio/IF/182_IF_B_T2T3_IQ.wav', 'path': 'resources/audio/IF/182_IF_B_T2T3_IQ.wav'},
    {'name': 'resources/audio/IF/288_IF_C_T1T4_FQ.wav', 'path': 'resources/audio/IF/288_IF_C_T1T4_FQ.wav'},
    {'name': 'resources/audio/IF/490_IF_D_T4T2_IS.wav', 'path': 'resources/audio/IF/490_IF_D_T4T2_IS.wav'},
    {'name': 'resources/audio/IF/159_IF_B_T1T4_MQ.wav', 'path': 'resources/audio/IF/159_IF_B_T1T4_MQ.wav'},
    {'name': 'resources/audio/IF/249_IF_B_T4T4_WS.wav', 'path': 'resources/audio/IF/249_IF_B_T4T4_WS.wav'},
    {'name': 'resources/audio/IF/259_IF_C_T1T1_MS.wav', 'path': 'resources/audio/IF/259_IF_C_T1T1_MS.wav'},
    {'name': 'resources/audio/IF/310_IF_C_T2T3_IQ.wav', 'path': 'resources/audio/IF/310_IF_C_T2T3_IQ.wav'},
    {'name': 'resources/audio/IF/193_IF_B_T3T1_WS.wav', 'path': 'resources/audio/IF/193_IF_B_T3T1_WS.wav'},
    {'name': 'resources/audio/IF/375_IF_C_T4T3_MQ.wav', 'path': 'resources/audio/IF/375_IF_C_T4T3_MQ.wav'},
    {'name': 'resources/audio/IF/401_IF_D_T1T3_WS.wav', 'path': 'resources/audio/IF/401_IF_D_T1T3_WS.wav'},
    {'name': 'resources/audio/IF/281_IF_C_T1T4_WS.wav', 'path': 'resources/audio/IF/281_IF_C_T1T4_WS.wav'},
    {'name': 'resources/audio/IF/204_IF_B_T3T2_FS.wav', 'path': 'resources/audio/IF/204_IF_B_T3T2_FS.wav'},
    {'name': 'resources/audio/IF/270_IF_C_T1T2_IQ.wav', 'path': 'resources/audio/IF/270_IF_C_T1T2_IQ.wav'},
    {'name': 'resources/audio/IF/502_IF_D_T4T3_IQ.wav', 'path': 'resources/audio/IF/502_IF_D_T4T3_IQ.wav'},
    {'name': 'resources/audio/IF/309_IF_C_T2T3_WQ.wav', 'path': 'resources/audio/IF/309_IF_C_T2T3_WQ.wav'},
    {'name': 'resources/audio/IF/161_IF_B_T2T1_WS.wav', 'path': 'resources/audio/IF/161_IF_B_T2T1_WS.wav'},
    {'name': 'resources/audio/IF/423_IF_D_T2T1_MQ.wav', 'path': 'resources/audio/IF/423_IF_D_T2T1_MQ.wav'},
    {'name': 'resources/audio/IF/504_IF_D_T4T3_FQ.wav', 'path': 'resources/audio/IF/504_IF_D_T4T3_FQ.wav'},
    {'name': 'resources/audio/IF/465_IF_D_T3T3_WS.wav', 'path': 'resources/audio/IF/465_IF_D_T3T3_WS.wav'},
    {'name': 'resources/audio/IF/095_IF_A_T3T4_MQ.wav', 'path': 'resources/audio/IF/095_IF_A_T3T4_MQ.wav'},
    {'name': 'resources/audio/IF/411_IF_D_T1T4_MS.wav', 'path': 'resources/audio/IF/411_IF_D_T1T4_MS.wav'},
    {'name': 'resources/audio/IF/263_IF_C_T1T1_MQ.wav', 'path': 'resources/audio/IF/263_IF_C_T1T1_MQ.wav'},
    {'name': 'resources/audio/IF/027_IF_A_T1T4_MS.wav', 'path': 'resources/audio/IF/027_IF_A_T1T4_MS.wav'},
    {'name': 'resources/audio/IF/261_IF_C_T1T1_WQ.wav', 'path': 'resources/audio/IF/261_IF_C_T1T1_WQ.wav'},
    {'name': 'resources/audio/IF/243_IF_B_T4T3_MS.wav', 'path': 'resources/audio/IF/243_IF_B_T4T3_MS.wav'},
    {'name': 'resources/audio/IF/026_IF_A_T1T4_IS.wav', 'path': 'resources/audio/IF/026_IF_A_T1T4_IS.wav'},
    {'name': 'resources/audio/IF/198_IF_B_T3T1_IQ.wav', 'path': 'resources/audio/IF/198_IF_B_T3T1_IQ.wav'},
    {'name': 'resources/audio/IF/403_IF_D_T1T3_MS.wav', 'path': 'resources/audio/IF/403_IF_D_T1T3_MS.wav'},
    {'name': 'resources/audio/IF/463_IF_D_T3T2_MQ.wav', 'path': 'resources/audio/IF/463_IF_D_T3T2_MQ.wav'},
    {'name': 'resources/audio/IF/324_IF_C_T3T1_FS.wav', 'path': 'resources/audio/IF/324_IF_C_T3T1_FS.wav'},
    {'name': 'resources/audio/IF/134_IF_B_T1T1_IQ.wav', 'path': 'resources/audio/IF/134_IF_B_T1T1_IQ.wav'},
    {'name': 'resources/audio/IF/320_IF_C_T2T4_FQ.wav', 'path': 'resources/audio/IF/320_IF_C_T2T4_FQ.wav'},
    {'name': 'resources/audio/IF/347_IF_C_T3T4_MS.wav', 'path': 'resources/audio/IF/347_IF_C_T3T4_MS.wav'},
    {'name': 'resources/audio/IF/004_IF_A_T1T1_FS.wav', 'path': 'resources/audio/IF/004_IF_A_T1T1_FS.wav'},
    {'name': 'resources/audio/IF/484_IF_D_T4T1_FS.wav', 'path': 'resources/audio/IF/484_IF_D_T4T1_FS.wav'},
    {'name': 'resources/audio/IF/464_IF_D_T3T2_FQ.wav', 'path': 'resources/audio/IF/464_IF_D_T3T2_FQ.wav'},
    {'name': 'resources/audio/IF/246_IF_B_T4T3_IQ.wav', 'path': 'resources/audio/IF/246_IF_B_T4T3_IQ.wav'},
    {'name': 'resources/audio/IF/474_IF_D_T3T4_IS.wav', 'path': 'resources/audio/IF/474_IF_D_T3T4_IS.wav'},
    {'name': 'resources/audio/IF/207_IF_B_T3T2_MQ.wav', 'path': 'resources/audio/IF/207_IF_B_T3T2_MQ.wav'},
    {'name': 'resources/audio/IF/173_IF_B_T2T2_WQ.wav', 'path': 'resources/audio/IF/173_IF_B_T2T2_WQ.wav'},
    {'name': 'resources/audio/IF/097_IF_A_T4T1_WS.wav', 'path': 'resources/audio/IF/097_IF_A_T4T1_WS.wav'},
    {'name': 'resources/audio/IF/160_IF_B_T1T4_FQ.wav', 'path': 'resources/audio/IF/160_IF_B_T1T4_FQ.wav'},
    {'name': 'resources/audio/IF/266_IF_C_T1T2_IS.wav', 'path': 'resources/audio/IF/266_IF_C_T1T2_IS.wav'},
    {'name': 'resources/audio/IF/366_IF_C_T4T2_IQ.wav', 'path': 'resources/audio/IF/366_IF_C_T4T2_IQ.wav'},
    {'name': 'resources/audio/IF/199_IF_B_T3T1_MQ.wav', 'path': 'resources/audio/IF/199_IF_B_T3T1_MQ.wav'},
    {'name': 'resources/audio/IF/212_IF_B_T3T3_FS.wav', 'path': 'resources/audio/IF/212_IF_B_T3T3_FS.wav'},
    {'name': 'resources/audio/IF/450_IF_D_T3T1_IS.wav', 'path': 'resources/audio/IF/450_IF_D_T3T1_IS.wav'},
    {'name': 'resources/audio/IF/454_IF_D_T3T1_IQ.wav', 'path': 'resources/audio/IF/454_IF_D_T3T1_IQ.wav'},
    {'name': 'resources/audio/IF/170_IF_B_T2T2_IS.wav', 'path': 'resources/audio/IF/170_IF_B_T2T2_IS.wav'},
    {'name': 'resources/audio/IF/437_IF_D_T2T3_WQ.wav', 'path': 'resources/audio/IF/437_IF_D_T2T3_WQ.wav'},
    {'name': 'resources/audio/IF/332_IF_C_T3T2_FS.wav', 'path': 'resources/audio/IF/332_IF_C_T3T2_FS.wav'},
    {'name': 'resources/audio/IF/280_IF_C_T1T3_FQ.wav', 'path': 'resources/audio/IF/280_IF_C_T1T3_FQ.wav'},
    {'name': 'resources/audio/IF/402_IF_D_T1T3_IS.wav', 'path': 'resources/audio/IF/402_IF_D_T1T3_IS.wav'},
    {'name': 'resources/audio/IF/376_IF_C_T4T3_FQ.wav', 'path': 'resources/audio/IF/376_IF_C_T4T3_FQ.wav'},
    {'name': 'resources/audio/IF/492_IF_D_T4T2_FS.wav', 'path': 'resources/audio/IF/492_IF_D_T4T2_FS.wav'},
    {'name': 'resources/audio/IF/088_IF_A_T3T3_FQ.wav', 'path': 'resources/audio/IF/088_IF_A_T3T3_FQ.wav'},
    {'name': 'resources/audio/IF/011_IF_A_T1T2_MS.wav', 'path': 'resources/audio/IF/011_IF_A_T1T2_MS.wav'},
    {'name': 'resources/audio/IF/255_IF_B_T4T4_MQ.wav', 'path': 'resources/audio/IF/255_IF_B_T4T4_MQ.wav'},
    {'name': 'resources/audio/IF/286_IF_C_T1T4_IQ.wav', 'path': 'resources/audio/IF/286_IF_C_T1T4_IQ.wav'},
    {'name': 'resources/audio/IF/413_IF_D_T1T4_WQ.wav', 'path': 'resources/audio/IF/413_IF_D_T1T4_WQ.wav'},
    {'name': 'resources/audio/IF/443_IF_D_T2T4_MS.wav', 'path': 'resources/audio/IF/443_IF_D_T2T4_MS.wav'},
    {'name': 'resources/audio/IF/124_IF_A_T4T4_FS.wav', 'path': 'resources/audio/IF/124_IF_A_T4T4_FS.wav'},
    {'name': 'resources/audio/IF/205_IF_B_T3T2_WQ.wav', 'path': 'resources/audio/IF/205_IF_B_T3T2_WQ.wav'},
    {'name': 'resources/audio/IF/098_IF_A_T4T1_IS.wav', 'path': 'resources/audio/IF/098_IF_A_T4T1_IS.wav'},
    {'name': 'resources/audio/IF/181_IF_B_T2T3_WQ.wav', 'path': 'resources/audio/IF/181_IF_B_T2T3_WQ.wav'},
    {'name': 'resources/audio/IF/330_IF_C_T3T2_IS.wav', 'path': 'resources/audio/IF/330_IF_C_T3T2_IS.wav'},
    {'name': 'resources/audio/IF/017_IF_A_T1T3_WS.wav', 'path': 'resources/audio/IF/017_IF_A_T1T3_WS.wav'},
    {'name': 'resources/audio/IF/317_IF_C_T2T4_WQ.wav', 'path': 'resources/audio/IF/317_IF_C_T2T4_WQ.wav'},
    {'name': 'resources/audio/IF/154_IF_B_T1T4_IS.wav', 'path': 'resources/audio/IF/154_IF_B_T1T4_IS.wav'},
    {'name': 'resources/audio/IF/220_IF_B_T3T4_FS.wav', 'path': 'resources/audio/IF/220_IF_B_T3T4_FS.wav'},
    {'name': 'resources/audio/IF/005_IF_A_T1T1_WQ.wav', 'path': 'resources/audio/IF/005_IF_A_T1T1_WQ.wav'},
    {'name': 'resources/audio/IF/224_IF_B_T3T4_FQ.wav', 'path': 'resources/audio/IF/224_IF_B_T3T4_FQ.wav'},
    {'name': 'resources/audio/IF/428_IF_D_T2T2_FS.wav', 'path': 'resources/audio/IF/428_IF_D_T2T2_FS.wav'},
    {'name': 'resources/audio/IF/174_IF_B_T2T2_IQ.wav', 'path': 'resources/audio/IF/174_IF_B_T2T2_IQ.wav'},
    {'name': 'resources/audio/IF/056_IF_A_T2T3_FQ.wav', 'path': 'resources/audio/IF/056_IF_A_T2T3_FQ.wav'},
    {'name': 'resources/audio/IF/066_IF_A_T3T1_IS.wav', 'path': 'resources/audio/IF/066_IF_A_T3T1_IS.wav'},
    {'name': 'resources/audio/IF/107_IF_A_T4T2_MS.wav', 'path': 'resources/audio/IF/107_IF_A_T4T2_MS.wav'},
    {'name': 'resources/audio/IF/305_IF_C_T2T3_WS.wav', 'path': 'resources/audio/IF/305_IF_C_T2T3_WS.wav'},
    {'name': 'resources/audio/IF/262_IF_C_T1T1_IQ.wav', 'path': 'resources/audio/IF/262_IF_C_T1T1_IQ.wav'},
    {'name': 'resources/audio/IF/138_IF_B_T1T2_IS.wav', 'path': 'resources/audio/IF/138_IF_B_T1T2_IS.wav'},
    {'name': 'resources/audio/IF/480_IF_D_T3T4_FQ.wav', 'path': 'resources/audio/IF/480_IF_D_T3T4_FQ.wav'},
    {'name': 'resources/audio/IF/007_IF_A_T1T1_MQ.wav', 'path': 'resources/audio/IF/007_IF_A_T1T1_MQ.wav'},
    {'name': 'resources/audio/IF/292_IF_C_T2T1_FS.wav', 'path': 'resources/audio/IF/292_IF_C_T2T1_FS.wav'},
    {'name': 'resources/audio/IF/150_IF_B_T1T3_IQ.wav', 'path': 'resources/audio/IF/150_IF_B_T1T3_IQ.wav'},
    {'name': 'resources/audio/IF/110_IF_A_T4T2_IQ.wav', 'path': 'resources/audio/IF/110_IF_A_T4T2_IQ.wav'},
    {'name': 'resources/audio/IF/074_IF_A_T3T2_IS.wav', 'path': 'resources/audio/IF/074_IF_A_T3T2_IS.wav'},
    {'name': 'resources/audio/IF/505_IF_D_T4T4_WS.wav', 'path': 'resources/audio/IF/505_IF_D_T4T4_WS.wav'},
    {'name': 'resources/audio/IF/467_IF_D_T3T3_MS.wav', 'path': 'resources/audio/IF/467_IF_D_T3T3_MS.wav'},
    {'name': 'resources/audio/IF/192_IF_B_T2T4_FQ.wav', 'path': 'resources/audio/IF/192_IF_B_T2T4_FQ.wav'},
    {'name': 'resources/audio/IF/226_IF_B_T4T1_IS.wav', 'path': 'resources/audio/IF/226_IF_B_T4T1_IS.wav'},
    {'name': 'resources/audio/IF/425_IF_D_T2T2_WS.wav', 'path': 'resources/audio/IF/425_IF_D_T2T2_WS.wav'},
    {'name': 'resources/audio/IF/140_IF_B_T1T2_FS.wav', 'path': 'resources/audio/IF/140_IF_B_T1T2_FS.wav'},
    {'name': 'resources/audio/IF/264_IF_C_T1T1_FQ.wav', 'path': 'resources/audio/IF/264_IF_C_T1T1_FQ.wav'},
    {'name': 'resources/audio/IF/322_IF_C_T3T1_IS.wav', 'path': 'resources/audio/IF/322_IF_C_T3T1_IS.wav'},
    {'name': 'resources/audio/IF/169_IF_B_T2T2_WS.wav', 'path': 'resources/audio/IF/169_IF_B_T2T2_WS.wav'},
    {'name': 'resources/audio/IF/077_IF_A_T3T2_WQ.wav', 'path': 'resources/audio/IF/077_IF_A_T3T2_WQ.wav'},
    {'name': 'resources/audio/IF/063_IF_A_T2T4_MQ.wav', 'path': 'resources/audio/IF/063_IF_A_T2T4_MQ.wav'},
    {'name': 'resources/audio/IF/152_IF_B_T1T3_FQ.wav', 'path': 'resources/audio/IF/152_IF_B_T1T3_FQ.wav'},
    {'name': 'resources/audio/IF/090_IF_A_T3T4_IS.wav', 'path': 'resources/audio/IF/090_IF_A_T3T4_IS.wav'},
    {'name': 'resources/audio/IF/044_IF_A_T2T2_FS.wav', 'path': 'resources/audio/IF/044_IF_A_T2T2_FS.wav'},
    {'name': 'resources/audio/IF/069_IF_A_T3T1_WQ.wav', 'path': 'resources/audio/IF/069_IF_A_T3T1_WQ.wav'},
    {'name': 'resources/audio/IF/358_IF_C_T4T1_IQ.wav', 'path': 'resources/audio/IF/358_IF_C_T4T1_IQ.wav'},
    {'name': 'resources/audio/IF/217_IF_B_T3T4_WS.wav', 'path': 'resources/audio/IF/217_IF_B_T3T4_WS.wav'},
    {'name': 'resources/audio/IF/328_IF_C_T3T1_FQ.wav', 'path': 'resources/audio/IF/328_IF_C_T3T1_FQ.wav'},
    {'name': 'resources/audio/IF/476_IF_D_T3T4_FS.wav', 'path': 'resources/audio/IF/476_IF_D_T3T4_FS.wav'},
    {'name': 'resources/audio/IF/080_IF_A_T3T2_FQ.wav', 'path': 'resources/audio/IF/080_IF_A_T3T2_FQ.wav'},
    {'name': 'resources/audio/IF/268_IF_C_T1T2_FS.wav', 'path': 'resources/audio/IF/268_IF_C_T1T2_FS.wav'},
    {'name': 'resources/audio/IF/048_IF_A_T2T2_FQ.wav', 'path': 'resources/audio/IF/048_IF_A_T2T2_FQ.wav'},
    {'name': 'resources/audio/IF/071_IF_A_T3T1_MQ.wav', 'path': 'resources/audio/IF/071_IF_A_T3T1_MQ.wav'},
    {'name': 'resources/audio/IF/445_IF_D_T2T4_WQ.wav', 'path': 'resources/audio/IF/445_IF_D_T2T4_WQ.wav'},
    {'name': 'resources/audio/IF/371_IF_C_T4T3_MS.wav', 'path': 'resources/audio/IF/371_IF_C_T4T3_MS.wav'},
    {'name': 'resources/audio/IF/509_IF_D_T4T4_WQ.wav', 'path': 'resources/audio/IF/509_IF_D_T4T4_WQ.wav'},
    {'name': 'resources/audio/IF/058_IF_A_T2T4_IS.wav', 'path': 'resources/audio/IF/058_IF_A_T2T4_IS.wav'},
    {'name': 'resources/audio/IF/350_IF_C_T3T4_IQ.wav', 'path': 'resources/audio/IF/350_IF_C_T3T4_IQ.wav'},
    {'name': 'resources/audio/IF/337_IF_C_T3T3_WS.wav', 'path': 'resources/audio/IF/337_IF_C_T3T3_WS.wav'},
    {'name': 'resources/audio/IF/111_IF_A_T4T2_MQ.wav', 'path': 'resources/audio/IF/111_IF_A_T4T2_MQ.wav'},
    {'name': 'resources/audio/IF/177_IF_B_T2T3_WS.wav', 'path': 'resources/audio/IF/177_IF_B_T2T3_WS.wav'},
    {'name': 'resources/audio/IF/252_IF_B_T4T4_FS.wav', 'path': 'resources/audio/IF/252_IF_B_T4T4_FS.wav'},
    {'name': 'resources/audio/IF/400_IF_D_T1T2_FQ.wav', 'path': 'resources/audio/IF/400_IF_D_T1T2_FQ.wav'},
    {'name': 'resources/audio/IF/244_IF_B_T4T3_FS.wav', 'path': 'resources/audio/IF/244_IF_B_T4T3_FS.wav'},
    {'name': 'resources/audio/IF/339_IF_C_T3T3_MS.wav', 'path': 'resources/audio/IF/339_IF_C_T3T3_MS.wav'},
    {'name': 'resources/audio/IF/132_IF_B_T1T1_FS.wav', 'path': 'resources/audio/IF/132_IF_B_T1T1_FS.wav'},
    {'name': 'resources/audio/IF/438_IF_D_T2T3_IQ.wav', 'path': 'resources/audio/IF/438_IF_D_T2T3_IQ.wav'},
    {'name': 'resources/audio/IF/336_IF_C_T3T2_FQ.wav', 'path': 'resources/audio/IF/336_IF_C_T3T2_FQ.wav'},
    {'name': 'resources/audio/IF/466_IF_D_T3T3_IS.wav', 'path': 'resources/audio/IF/466_IF_D_T3T3_IS.wav'},
    {'name': 'resources/audio/IF/410_IF_D_T1T4_IS.wav', 'path': 'resources/audio/IF/410_IF_D_T1T4_IS.wav'},
    {'name': 'resources/audio/IF/446_IF_D_T2T4_IQ.wav', 'path': 'resources/audio/IF/446_IF_D_T2T4_IQ.wav'},
    {'name': 'resources/audio/IF/478_IF_D_T3T4_IQ.wav', 'path': 'resources/audio/IF/478_IF_D_T3T4_IQ.wav'},
    {'name': 'resources/audio/IF/351_IF_C_T3T4_MQ.wav', 'path': 'resources/audio/IF/351_IF_C_T3T4_MQ.wav'},
    {'name': 'resources/audio/IF/458_IF_D_T3T2_IS.wav', 'path': 'resources/audio/IF/458_IF_D_T3T2_IS.wav'},
    {'name': 'resources/audio/IF/203_IF_B_T3T2_MS.wav', 'path': 'resources/audio/IF/203_IF_B_T3T2_MS.wav'},
    {'name': 'resources/audio/IF/379_IF_C_T4T4_MS.wav', 'path': 'resources/audio/IF/379_IF_C_T4T4_MS.wav'},
    {'name': 'resources/audio/IF/495_IF_D_T4T2_MQ.wav', 'path': 'resources/audio/IF/495_IF_D_T4T2_MQ.wav'},
    {'name': 'resources/audio/IF/333_IF_C_T3T2_WQ.wav', 'path': 'resources/audio/IF/333_IF_C_T3T2_WQ.wav'},
    {'name': 'resources/audio/IF/156_IF_B_T1T4_FS.wav', 'path': 'resources/audio/IF/156_IF_B_T1T4_FS.wav'},
    {'name': 'resources/audio/IF/223_IF_B_T3T4_MQ.wav', 'path': 'resources/audio/IF/223_IF_B_T3T4_MQ.wav'},
    {'name': 'resources/audio/IF/396_IF_D_T1T2_FS.wav', 'path': 'resources/audio/IF/396_IF_D_T1T2_FS.wav'},
    {'name': 'resources/audio/IF/325_IF_C_T3T1_WQ.wav', 'path': 'resources/audio/IF/325_IF_C_T3T1_WQ.wav'},
    {'name': 'resources/audio/IF/420_IF_D_T2T1_FS.wav', 'path': 'resources/audio/IF/420_IF_D_T2T1_FS.wav'},
    {'name': 'resources/audio/IF/409_IF_D_T1T4_WS.wav', 'path': 'resources/audio/IF/409_IF_D_T1T4_WS.wav'},
    {'name': 'resources/audio/IF/412_IF_D_T1T4_FS.wav', 'path': 'resources/audio/IF/412_IF_D_T1T4_FS.wav'},
    {'name': 'resources/audio/IF/166_IF_B_T2T1_IQ.wav', 'path': 'resources/audio/IF/166_IF_B_T2T1_IQ.wav'},
    {'name': 'resources/audio/IF/100_IF_A_T4T1_FS.wav', 'path': 'resources/audio/IF/100_IF_A_T4T1_FS.wav'},
    {'name': 'resources/audio/IF/231_IF_B_T4T1_MQ.wav', 'path': 'resources/audio/IF/231_IF_B_T4T1_MQ.wav'},
    {'name': 'resources/audio/IF/304_IF_C_T2T2_FQ.wav', 'path': 'resources/audio/IF/304_IF_C_T2T2_FQ.wav'},
    {'name': 'resources/audio/IF/131_IF_B_T1T1_MS.wav', 'path': 'resources/audio/IF/131_IF_B_T1T1_MS.wav'},
    {'name': 'resources/audio/IF/148_IF_B_T1T3_FS.wav', 'path': 'resources/audio/IF/148_IF_B_T1T3_FS.wav'},
    {'name': 'resources/audio/IF/256_IF_B_T4T4_FQ.wav', 'path': 'resources/audio/IF/256_IF_B_T4T4_FQ.wav'},
    {'name': 'resources/audio/IF/040_IF_A_T2T1_FQ.wav', 'path': 'resources/audio/IF/040_IF_A_T2T1_FQ.wav'},
    {'name': 'resources/audio/IF/470_IF_D_T3T3_IQ.wav', 'path': 'resources/audio/IF/470_IF_D_T3T3_IQ.wav'},
    {'name': 'resources/audio/IF/194_IF_B_T3T1_IS.wav', 'path': 'resources/audio/IF/194_IF_B_T3T1_IS.wav'},
    {'name': 'resources/audio/IF/236_IF_B_T4T2_FS.wav', 'path': 'resources/audio/IF/236_IF_B_T4T2_FS.wav'},
    {'name': 'resources/audio/IF/141_IF_B_T1T2_WQ.wav', 'path': 'resources/audio/IF/141_IF_B_T1T2_WQ.wav'},
    {'name': 'resources/audio/IF/032_IF_A_T1T4_FQ.wav', 'path': 'resources/audio/IF/032_IF_A_T1T4_FQ.wav'},
    {'name': 'resources/audio/IF/354_IF_C_T4T1_IS.wav', 'path': 'resources/audio/IF/354_IF_C_T4T1_IS.wav'},
    {'name': 'resources/audio/IF/216_IF_B_T3T3_FQ.wav', 'path': 'resources/audio/IF/216_IF_B_T3T3_FQ.wav'},
    {'name': 'resources/audio/IF/359_IF_C_T4T1_MQ.wav', 'path': 'resources/audio/IF/359_IF_C_T4T1_MQ.wav'},
    {'name': 'resources/audio/IF/257_IF_C_T1T1_WS.wav', 'path': 'resources/audio/IF/257_IF_C_T1T1_WS.wav'},
    {'name': 'resources/audio/IF/453_IF_D_T3T1_WQ.wav', 'path': 'resources/audio/IF/453_IF_D_T3T1_WQ.wav'},
    {'name': 'resources/audio/IF/006_IF_A_T1T1_IQ.wav', 'path': 'resources/audio/IF/006_IF_A_T1T1_IQ.wav'},
    {'name': 'resources/audio/IF/291_IF_C_T2T1_MS.wav', 'path': 'resources/audio/IF/291_IF_C_T2T1_MS.wav'},
    {'name': 'resources/audio/IF/045_IF_A_T2T2_WQ.wav', 'path': 'resources/audio/IF/045_IF_A_T2T2_WQ.wav'},
    {'name': 'resources/audio/IF/369_IF_C_T4T3_WS.wav', 'path': 'resources/audio/IF/369_IF_C_T4T3_WS.wav'},
    {'name': 'resources/audio/IF/186_IF_B_T2T4_IS.wav', 'path': 'resources/audio/IF/186_IF_B_T2T4_IS.wav'},
    {'name': 'resources/audio/IF/130_IF_B_T1T1_IS.wav', 'path': 'resources/audio/IF/130_IF_B_T1T1_IS.wav'},
    {'name': 'resources/audio/IF/214_IF_B_T3T3_IQ.wav', 'path': 'resources/audio/IF/214_IF_B_T3T3_IQ.wav'},
    {'name': 'resources/audio/IF/144_IF_B_T1T2_FQ.wav', 'path': 'resources/audio/IF/144_IF_B_T1T2_FQ.wav'},
    {'name': 'resources/audio/IF/414_IF_D_T1T4_IQ.wav', 'path': 'resources/audio/IF/414_IF_D_T1T4_IQ.wav'},
    {'name': 'resources/audio/IF/362_IF_C_T4T2_IS.wav', 'path': 'resources/audio/IF/362_IF_C_T4T2_IS.wav'},
    {'name': 'resources/audio/IF/019_IF_A_T1T3_MS.wav', 'path': 'resources/audio/IF/019_IF_A_T1T3_MS.wav'},
    {'name': 'resources/audio/IF/398_IF_D_T1T2_IQ.wav', 'path': 'resources/audio/IF/398_IF_D_T1T2_IQ.wav'},
    {'name': 'resources/audio/IF/311_IF_C_T2T3_MQ.wav', 'path': 'resources/audio/IF/311_IF_C_T2T3_MQ.wav'},
    {'name': 'resources/audio/IF/323_IF_C_T3T1_MS.wav', 'path': 'resources/audio/IF/323_IF_C_T3T1_MS.wav'},
    {'name': 'resources/audio/IF/508_IF_D_T4T4_FS.wav', 'path': 'resources/audio/IF/508_IF_D_T4T4_FS.wav'},
    {'name': 'resources/audio/IF/308_IF_C_T2T3_FS.wav', 'path': 'resources/audio/IF/308_IF_C_T2T3_FS.wav'},
    {'name': 'resources/audio/IF/422_IF_D_T2T1_IQ.wav', 'path': 'resources/audio/IF/422_IF_D_T2T1_IQ.wav'},
    {'name': 'resources/audio/IF/287_IF_C_T1T4_MQ.wav', 'path': 'resources/audio/IF/287_IF_C_T1T4_MQ.wav'},
    {'name': 'resources/audio/IF/059_IF_A_T2T4_MS.wav', 'path': 'resources/audio/IF/059_IF_A_T2T4_MS.wav'},
    {'name': 'resources/audio/IF/184_IF_B_T2T3_FQ.wav', 'path': 'resources/audio/IF/184_IF_B_T2T3_FQ.wav'},
    {'name': 'resources/audio/IF/082_IF_A_T3T3_IS.wav', 'path': 'resources/audio/IF/082_IF_A_T3T3_IS.wav'},
    {'name': 'resources/audio/IF/031_IF_A_T1T4_MQ.wav', 'path': 'resources/audio/IF/031_IF_A_T1T4_MQ.wav'},
    {'name': 'resources/Beep.wav', 'path': 'resources/Beep.wav'},
    {'name': 'resources/5_Pra_end.png', 'path': 'resources/5_Pra_end.png'},
    {'name': 'resources/6_Exp.png', 'path': 'resources/6_Exp.png'},
    {'name': 'resources/7_break.png', 'path': 'resources/7_break.png'},
    {'name': 'resources/8_end.png', 'path': 'resources/8_end.png'},
    {'name': 'resources/1_SQ.png', 'path': 'resources/1_SQ.png'},
    {'name': 'resources/2_QS.png', 'path': 'resources/2_QS.png'},
    {'name': 'resources/3_SQ.png', 'path': 'resources/3_SQ.png'},
    {'name': 'resources/4_QS.png', 'path': 'resources/4_QS.png'},
    {'name': 'resources/5_Pra_end.png', 'path': 'resources/5_Pra_end.png'},
    {'name': 'resources/6_Exp.png', 'path': 'resources/6_Exp.png'},
    {'name': 'resources/7_break.png', 'path': 'resources/7_break.png'},
    {'name': 'resources/8_end.png', 'path': 'resources/8_end.png'},
    {'name': 'resources/Beep.wav', 'path': 'resources/Beep.wav'},
    {'name': 'resources/practice_trials.csv', 'path': 'resources/practice_trials.csv'},
    {'name': 'resources/list1.csv', 'path': 'resources/list1.csv'},
    {'name': 'resources/list2.csv', 'path': 'resources/list2.csv'},
    {'name': 'resources/list3.csv', 'path': 'resources/list3.csv'},
    {'name': 'resources/list4.csv', 'path': 'resources/list4.csv'},
    {'name': 'resources/audio/IFP/001_IFP_S1_T3T1_WS.wav', 'path': 'resources/audio/IFP/001_IFP_S1_T3T1_WS.wav'},
    {'name': 'resources/audio/IFP/002_IFP_S1_T3T1_IS.wav', 'path': 'resources/audio/IFP/002_IFP_S1_T3T1_IS.wav'},
    {'name': 'resources/audio/IFP/003_IFP_S1_T3T1_MS.wav', 'path': 'resources/audio/IFP/003_IFP_S1_T3T1_MS.wav'},
    {'name': 'resources/audio/IFP/004_IFP_S1_T3T1_FS.wav', 'path': 'resources/audio/IFP/004_IFP_S1_T3T1_FS.wav'},
    {'name': 'resources/audio/IFP/006_IFP_S1_T3T1_IQ.wav', 'path': 'resources/audio/IFP/006_IFP_S1_T3T1_IQ.wav'},
    {'name': 'resources/audio/IFP/007_IFP_S1_T3T1_MQ.wav', 'path': 'resources/audio/IFP/007_IFP_S1_T3T1_MQ.wav'},
    {'name': 'resources/audio/IFP/008_IFP_S1_T3T1_FQ.wav', 'path': 'resources/audio/IFP/008_IFP_S1_T3T1_FQ.wav'},
    {'name': 'resources/audio/IFP/009_IFP_S2_T2T2_WS.wav', 'path': 'resources/audio/IFP/009_IFP_S2_T2T2_WS.wav'},
    {'name': 'resources/audio/IFP/010_IFP_S2_T2T2_IS.wav', 'path': 'resources/audio/IFP/010_IFP_S2_T2T2_IS.wav'},
    {'name': 'resources/audio/IFP/012_IFP_S2_T2T2_FS.wav', 'path': 'resources/audio/IFP/012_IFP_S2_T2T2_FS.wav'},
    {'name': 'resources/audio/IFP/013_IFP_S2_T2T2_WQ.wav', 'path': 'resources/audio/IFP/013_IFP_S2_T2T2_WQ.wav'},
    {'name': 'resources/audio/IFP/014_IFP_S2_T2T2_IQ.wav', 'path': 'resources/audio/IFP/014_IFP_S2_T2T2_IQ.wav'},
    {'name': 'resources/audio/IFP/015_IFP_S2_T2T2_MQ.wav', 'path': 'resources/audio/IFP/015_IFP_S2_T2T2_MQ.wav'},
    {'name': 'resources/audio/IFP/016_IFP_S2_T2T2_FQ.wav', 'path': 'resources/audio/IFP/016_IFP_S2_T2T2_FQ.wav'},
    {'name': 'resources/audio/IFP/017_IFP_S3_T1T2_WS.wav', 'path': 'resources/audio/IFP/017_IFP_S3_T1T2_WS.wav'},
    {'name': 'resources/audio/IFP/018_IFP_S3_T1T2_IS.wav', 'path': 'resources/audio/IFP/018_IFP_S3_T1T2_IS.wav'},
    {'name': 'resources/audio/IFP/019_IFP_S3_T1T2_MS.wav', 'path': 'resources/audio/IFP/019_IFP_S3_T1T2_MS.wav'},
    {'name': 'resources/audio/IFP/020_IFP_S3_T1T2_FS.wav', 'path': 'resources/audio/IFP/020_IFP_S3_T1T2_FS.wav'},
    {'name': 'resources/audio/IFP/021_IFP_S3_T1T2_WQ.wav', 'path': 'resources/audio/IFP/021_IFP_S3_T1T2_WQ.wav'},
    {'name': 'resources/audio/IFP/022_IFP_S3_T1T2_IQ.wav', 'path': 'resources/audio/IFP/022_IFP_S3_T1T2_IQ.wav'},
    {'name': 'resources/audio/IFP/023_IFP_S3_T1T2_MQ.wav', 'path': 'resources/audio/IFP/023_IFP_S3_T1T2_MQ.wav'},
    {'name': 'resources/audio/IFP/024_IFP_S3_T1T2_FQ.wav', 'path': 'resources/audio/IFP/024_IFP_S3_T1T2_FQ.wav'},
    {'name': 'resources/audio/IFP/025_IFP_S4_T1T2_WS.wav', 'path': 'resources/audio/IFP/025_IFP_S4_T1T2_WS.wav'},
    {'name': 'resources/audio/IFP/026_IFP_S4_T1T2_IS.wav', 'path': 'resources/audio/IFP/026_IFP_S4_T1T2_IS.wav'},
    {'name': 'resources/audio/IFP/027_IFP_S4_T1T2_MS.wav', 'path': 'resources/audio/IFP/027_IFP_S4_T1T2_MS.wav'},
    {'name': 'resources/audio/IFP/028_IFP_S4_T1T2_FS.wav', 'path': 'resources/audio/IFP/028_IFP_S4_T1T2_FS.wav'},
    {'name': 'resources/audio/IFP/029_IFP_S4_T1T2_WQ.wav', 'path': 'resources/audio/IFP/029_IFP_S4_T1T2_WQ.wav'},
    {'name': 'resources/audio/IFP/030_IFP_S4_T1T2_IQ.wav', 'path': 'resources/audio/IFP/030_IFP_S4_T1T2_IQ.wav'},
    {'name': 'resources/audio/IFP/031_IFP_S4_T1T2_MQ.wav', 'path': 'resources/audio/IFP/031_IFP_S4_T1T2_MQ.wav'},
    {'name': 'resources/audio/IFP/033_IFP_S5_T3T1_WS.wav', 'path': 'resources/audio/IFP/033_IFP_S5_T3T1_WS.wav'},
    {'name': 'resources/audio/IFP/034_IFP_S5_T3T1_IS.wav', 'path': 'resources/audio/IFP/034_IFP_S5_T3T1_IS.wav'},
    {'name': 'resources/audio/IFP/035_IFP_S5_T3T1_MS.wav', 'path': 'resources/audio/IFP/035_IFP_S5_T3T1_MS.wav'},
    {'name': 'resources/audio/IFP/037_IFP_S5_T3T1_WQ.wav', 'path': 'resources/audio/IFP/037_IFP_S5_T3T1_WQ.wav'},
    {'name': 'resources/audio/IFP/038_IFP_S5_T3T1_IQ.wav', 'path': 'resources/audio/IFP/038_IFP_S5_T3T1_IQ.wav'},
    {'name': 'resources/audio/IFP/039_IFP_S5_T3T1_MQ.wav', 'path': 'resources/audio/IFP/039_IFP_S5_T3T1_MQ.wav'},
    {'name': 'resources/audio/IFP/040_IFP_S5_T3T1_FQ.wav', 'path': 'resources/audio/IFP/040_IFP_S5_T3T1_FQ.wav'},
    {'name': 'resources/audio/IFP/041_IFP_S6_T1T4_WS.wav', 'path': 'resources/audio/IFP/041_IFP_S6_T1T4_WS.wav'},
    {'name': 'resources/audio/IFP/042_IFP_S6_T1T4_IS.wav', 'path': 'resources/audio/IFP/042_IFP_S6_T1T4_IS.wav'},
    {'name': 'resources/audio/IFP/043_IFP_S6_T1T4_MS.wav', 'path': 'resources/audio/IFP/043_IFP_S6_T1T4_MS.wav'},
    {'name': 'resources/audio/IFP/044_IFP_S6_T1T4_FS.wav', 'path': 'resources/audio/IFP/044_IFP_S6_T1T4_FS.wav'},
    {'name': 'resources/audio/IFP/045_IFP_S6_T1T4_WQ.wav', 'path': 'resources/audio/IFP/045_IFP_S6_T1T4_WQ.wav'},
    {'name': 'resources/audio/IFP/047_IFP_S6_T1T4_MQ.wav', 'path': 'resources/audio/IFP/047_IFP_S6_T1T4_MQ.wav'},
    {'name': 'resources/audio/IFP/048_IFP_S6_T1T4_FQ.wav', 'path': 'resources/audio/IFP/048_IFP_S6_T1T4_FQ.wav'},
    {'name': 'resources/audio/IFP/049_IFP_S7_T1T3_WS.wav', 'path': 'resources/audio/IFP/049_IFP_S7_T1T3_WS.wav'},
    {'name': 'resources/audio/IFP/050_IFP_S7_T1T3_IS.wav', 'path': 'resources/audio/IFP/050_IFP_S7_T1T3_IS.wav'},
    {'name': 'resources/audio/IFP/051_IFP_S7_T1T3_MS.wav', 'path': 'resources/audio/IFP/051_IFP_S7_T1T3_MS.wav'},
    {'name': 'resources/audio/IFP/052_IFP_S7_T1T3_FS.wav', 'path': 'resources/audio/IFP/052_IFP_S7_T1T3_FS.wav'},
    {'name': 'resources/audio/IFP/053_IFP_S7_T1T3_WQ.wav', 'path': 'resources/audio/IFP/053_IFP_S7_T1T3_WQ.wav'},
    {'name': 'resources/audio/IFP/054_IFP_S7_T1T3_IQ.wav', 'path': 'resources/audio/IFP/054_IFP_S7_T1T3_IQ.wav'},
    {'name': 'resources/audio/IFP/055_IFP_S7_T1T3_MQ.wav', 'path': 'resources/audio/IFP/055_IFP_S7_T1T3_MQ.wav'},
    {'name': 'resources/audio/IFP/056_IFP_S7_T1T3_FQ.wav', 'path': 'resources/audio/IFP/056_IFP_S7_T1T3_FQ.wav'},
    {'name': 'resources/audio/IFP/057_IFP_S8_T4T1_WS.wav', 'path': 'resources/audio/IFP/057_IFP_S8_T4T1_WS.wav'},
    {'name': 'resources/audio/IFP/058_IFP_S8_T4T1_IS.wav', 'path': 'resources/audio/IFP/058_IFP_S8_T4T1_IS.wav'},
    {'name': 'resources/audio/IFP/059_IFP_S8_T4T1_MS.wav', 'path': 'resources/audio/IFP/059_IFP_S8_T4T1_MS.wav'},
    {'name': 'resources/audio/IFP/061_IFP_S8_T4T1_WQ.wav', 'path': 'resources/audio/IFP/061_IFP_S8_T4T1_WQ.wav'},
    {'name': 'resources/audio/IFP/063_IFP_S8_T4T1_MQ.wav', 'path': 'resources/audio/IFP/063_IFP_S8_T4T1_MQ.wav'},
    {'name': 'resources/audio/IF/001_IF_A_T1T1_WS.wav', 'path': 'resources/audio/IF/001_IF_A_T1T1_WS.wav'},
    {'name': 'resources/audio/IF/002_IF_A_T1T1_IS.wav', 'path': 'resources/audio/IF/002_IF_A_T1T1_IS.wav'},
    {'name': 'resources/audio/IF/003_IF_A_T1T1_MS.wav', 'path': 'resources/audio/IF/003_IF_A_T1T1_MS.wav'},
    {'name': 'resources/audio/IF/004_IF_A_T1T1_FS.wav', 'path': 'resources/audio/IF/004_IF_A_T1T1_FS.wav'},
    {'name': 'resources/audio/IF/005_IF_A_T1T1_WQ.wav', 'path': 'resources/audio/IF/005_IF_A_T1T1_WQ.wav'},
    {'name': 'resources/audio/IF/006_IF_A_T1T1_IQ.wav', 'path': 'resources/audio/IF/006_IF_A_T1T1_IQ.wav'},
    {'name': 'resources/audio/IF/007_IF_A_T1T1_MQ.wav', 'path': 'resources/audio/IF/007_IF_A_T1T1_MQ.wav'},
    {'name': 'resources/audio/IF/008_IF_A_T1T1_FQ.wav', 'path': 'resources/audio/IF/008_IF_A_T1T1_FQ.wav'},
    {'name': 'resources/audio/IF/009_IF_A_T1T2_WS.wav', 'path': 'resources/audio/IF/009_IF_A_T1T2_WS.wav'},
    {'name': 'resources/audio/IF/010_IF_A_T1T2_IS.wav', 'path': 'resources/audio/IF/010_IF_A_T1T2_IS.wav'},
    {'name': 'resources/audio/IF/011_IF_A_T1T2_MS.wav', 'path': 'resources/audio/IF/011_IF_A_T1T2_MS.wav'},
    {'name': 'resources/audio/IF/012_IF_A_T1T2_FS.wav', 'path': 'resources/audio/IF/012_IF_A_T1T2_FS.wav'},
    {'name': 'resources/audio/IF/013_IF_A_T1T2_WQ.wav', 'path': 'resources/audio/IF/013_IF_A_T1T2_WQ.wav'},
    {'name': 'resources/audio/IF/014_IF_A_T1T2_IQ.wav', 'path': 'resources/audio/IF/014_IF_A_T1T2_IQ.wav'},
    {'name': 'resources/audio/IF/015_IF_A_T1T2_MQ.wav', 'path': 'resources/audio/IF/015_IF_A_T1T2_MQ.wav'},
    {'name': 'resources/audio/IF/016_IF_A_T1T2_FQ.wav', 'path': 'resources/audio/IF/016_IF_A_T1T2_FQ.wav'},
    {'name': 'resources/audio/IF/017_IF_A_T1T3_WS.wav', 'path': 'resources/audio/IF/017_IF_A_T1T3_WS.wav'},
    {'name': 'resources/audio/IF/018_IF_A_T1T3_IS.wav', 'path': 'resources/audio/IF/018_IF_A_T1T3_IS.wav'},
    {'name': 'resources/audio/IF/019_IF_A_T1T3_MS.wav', 'path': 'resources/audio/IF/019_IF_A_T1T3_MS.wav'},
    {'name': 'resources/audio/IF/020_IF_A_T1T3_FS.wav', 'path': 'resources/audio/IF/020_IF_A_T1T3_FS.wav'},
    {'name': 'resources/audio/IF/021_IF_A_T1T3_WQ.wav', 'path': 'resources/audio/IF/021_IF_A_T1T3_WQ.wav'},
    {'name': 'resources/audio/IF/022_IF_A_T1T3_IQ.wav', 'path': 'resources/audio/IF/022_IF_A_T1T3_IQ.wav'},
    {'name': 'resources/audio/IF/023_IF_A_T1T3_MQ.wav', 'path': 'resources/audio/IF/023_IF_A_T1T3_MQ.wav'},
    {'name': 'resources/audio/IF/024_IF_A_T1T3_FQ.wav', 'path': 'resources/audio/IF/024_IF_A_T1T3_FQ.wav'},
    {'name': 'resources/audio/IF/025_IF_A_T1T4_WS.wav', 'path': 'resources/audio/IF/025_IF_A_T1T4_WS.wav'},
    {'name': 'resources/audio/IF/026_IF_A_T1T4_IS.wav', 'path': 'resources/audio/IF/026_IF_A_T1T4_IS.wav'},
    {'name': 'resources/audio/IF/027_IF_A_T1T4_MS.wav', 'path': 'resources/audio/IF/027_IF_A_T1T4_MS.wav'},
    {'name': 'resources/audio/IF/028_IF_A_T1T4_FS.wav', 'path': 'resources/audio/IF/028_IF_A_T1T4_FS.wav'},
    {'name': 'resources/audio/IF/029_IF_A_T1T4_WQ.wav', 'path': 'resources/audio/IF/029_IF_A_T1T4_WQ.wav'},
    {'name': 'resources/audio/IF/030_IF_A_T1T4_IQ.wav', 'path': 'resources/audio/IF/030_IF_A_T1T4_IQ.wav'},
    {'name': 'resources/audio/IF/031_IF_A_T1T4_MQ.wav', 'path': 'resources/audio/IF/031_IF_A_T1T4_MQ.wav'},
    {'name': 'resources/audio/IF/032_IF_A_T1T4_FQ.wav', 'path': 'resources/audio/IF/032_IF_A_T1T4_FQ.wav'},
    {'name': 'resources/audio/IF/033_IF_A_T2T1_WS.wav', 'path': 'resources/audio/IF/033_IF_A_T2T1_WS.wav'},
    {'name': 'resources/audio/IF/034_IF_A_T2T1_IS.wav', 'path': 'resources/audio/IF/034_IF_A_T2T1_IS.wav'},
    {'name': 'resources/audio/IF/035_IF_A_T2T1_MS.wav', 'path': 'resources/audio/IF/035_IF_A_T2T1_MS.wav'},
    {'name': 'resources/audio/IF/036_IF_A_T2T1_FS.wav', 'path': 'resources/audio/IF/036_IF_A_T2T1_FS.wav'},
    {'name': 'resources/audio/IF/037_IF_A_T2T1_WQ.wav', 'path': 'resources/audio/IF/037_IF_A_T2T1_WQ.wav'},
    {'name': 'resources/audio/IF/038_IF_A_T2T1_IQ.wav', 'path': 'resources/audio/IF/038_IF_A_T2T1_IQ.wav'},
    {'name': 'resources/audio/IF/039_IF_A_T2T1_MQ.wav', 'path': 'resources/audio/IF/039_IF_A_T2T1_MQ.wav'},
    {'name': 'resources/audio/IF/040_IF_A_T2T1_FQ.wav', 'path': 'resources/audio/IF/040_IF_A_T2T1_FQ.wav'},
    {'name': 'resources/audio/IF/041_IF_A_T2T2_WS.wav', 'path': 'resources/audio/IF/041_IF_A_T2T2_WS.wav'},
    {'name': 'resources/audio/IF/042_IF_A_T2T2_IS.wav', 'path': 'resources/audio/IF/042_IF_A_T2T2_IS.wav'},
    {'name': 'resources/audio/IF/043_IF_A_T2T2_MS.wav', 'path': 'resources/audio/IF/043_IF_A_T2T2_MS.wav'},
    {'name': 'resources/audio/IF/044_IF_A_T2T2_FS.wav', 'path': 'resources/audio/IF/044_IF_A_T2T2_FS.wav'},
    {'name': 'resources/audio/IF/045_IF_A_T2T2_WQ.wav', 'path': 'resources/audio/IF/045_IF_A_T2T2_WQ.wav'},
    {'name': 'resources/audio/IF/046_IF_A_T2T2_IQ.wav', 'path': 'resources/audio/IF/046_IF_A_T2T2_IQ.wav'},
    {'name': 'resources/audio/IF/047_IF_A_T2T2_MQ.wav', 'path': 'resources/audio/IF/047_IF_A_T2T2_MQ.wav'},
    {'name': 'resources/audio/IF/048_IF_A_T2T2_FQ.wav', 'path': 'resources/audio/IF/048_IF_A_T2T2_FQ.wav'},
    {'name': 'resources/audio/IF/049_IF_A_T2T3_WS.wav', 'path': 'resources/audio/IF/049_IF_A_T2T3_WS.wav'},
    {'name': 'resources/audio/IF/050_IF_A_T2T3_IS.wav', 'path': 'resources/audio/IF/050_IF_A_T2T3_IS.wav'},
    {'name': 'resources/audio/IF/051_IF_A_T2T3_MS.wav', 'path': 'resources/audio/IF/051_IF_A_T2T3_MS.wav'},
    {'name': 'resources/audio/IF/052_IF_A_T2T3_FS.wav', 'path': 'resources/audio/IF/052_IF_A_T2T3_FS.wav'},
    {'name': 'resources/audio/IF/053_IF_A_T2T3_WQ.wav', 'path': 'resources/audio/IF/053_IF_A_T2T3_WQ.wav'},
    {'name': 'resources/audio/IF/054_IF_A_T2T3_IQ.wav', 'path': 'resources/audio/IF/054_IF_A_T2T3_IQ.wav'},
    {'name': 'resources/audio/IF/055_IF_A_T2T3_MQ.wav', 'path': 'resources/audio/IF/055_IF_A_T2T3_MQ.wav'},
    {'name': 'resources/audio/IF/056_IF_A_T2T3_FQ.wav', 'path': 'resources/audio/IF/056_IF_A_T2T3_FQ.wav'},
    {'name': 'resources/audio/IF/057_IF_A_T2T4_WS.wav', 'path': 'resources/audio/IF/057_IF_A_T2T4_WS.wav'},
    {'name': 'resources/audio/IF/058_IF_A_T2T4_IS.wav', 'path': 'resources/audio/IF/058_IF_A_T2T4_IS.wav'},
    {'name': 'resources/audio/IF/059_IF_A_T2T4_MS.wav', 'path': 'resources/audio/IF/059_IF_A_T2T4_MS.wav'},
    {'name': 'resources/audio/IF/060_IF_A_T2T4_FS.wav', 'path': 'resources/audio/IF/060_IF_A_T2T4_FS.wav'},
    {'name': 'resources/audio/IF/061_IF_A_T2T4_WQ.wav', 'path': 'resources/audio/IF/061_IF_A_T2T4_WQ.wav'},
    {'name': 'resources/audio/IF/062_IF_A_T2T4_IQ.wav', 'path': 'resources/audio/IF/062_IF_A_T2T4_IQ.wav'},
    {'name': 'resources/audio/IF/063_IF_A_T2T4_MQ.wav', 'path': 'resources/audio/IF/063_IF_A_T2T4_MQ.wav'},
    {'name': 'resources/audio/IF/064_IF_A_T2T4_FQ.wav', 'path': 'resources/audio/IF/064_IF_A_T2T4_FQ.wav'},
    {'name': 'resources/audio/IF/065_IF_A_T3T1_WS.wav', 'path': 'resources/audio/IF/065_IF_A_T3T1_WS.wav'},
    {'name': 'resources/audio/IF/066_IF_A_T3T1_IS.wav', 'path': 'resources/audio/IF/066_IF_A_T3T1_IS.wav'},
    {'name': 'resources/audio/IF/067_IF_A_T3T1_MS.wav', 'path': 'resources/audio/IF/067_IF_A_T3T1_MS.wav'},
    {'name': 'resources/audio/IF/068_IF_A_T3T1_FS.wav', 'path': 'resources/audio/IF/068_IF_A_T3T1_FS.wav'},
    {'name': 'resources/audio/IF/069_IF_A_T3T1_WQ.wav', 'path': 'resources/audio/IF/069_IF_A_T3T1_WQ.wav'},
    {'name': 'resources/audio/IF/070_IF_A_T3T1_IQ.wav', 'path': 'resources/audio/IF/070_IF_A_T3T1_IQ.wav'},
    {'name': 'resources/audio/IF/071_IF_A_T3T1_MQ.wav', 'path': 'resources/audio/IF/071_IF_A_T3T1_MQ.wav'},
    {'name': 'resources/audio/IF/072_IF_A_T3T1_FQ.wav', 'path': 'resources/audio/IF/072_IF_A_T3T1_FQ.wav'},
    {'name': 'resources/audio/IF/073_IF_A_T3T2_WS.wav', 'path': 'resources/audio/IF/073_IF_A_T3T2_WS.wav'},
    {'name': 'resources/audio/IF/074_IF_A_T3T2_IS.wav', 'path': 'resources/audio/IF/074_IF_A_T3T2_IS.wav'},
    {'name': 'resources/audio/IF/075_IF_A_T3T2_MS.wav', 'path': 'resources/audio/IF/075_IF_A_T3T2_MS.wav'},
    {'name': 'resources/audio/IF/076_IF_A_T3T2_FS.wav', 'path': 'resources/audio/IF/076_IF_A_T3T2_FS.wav'},
    {'name': 'resources/audio/IF/077_IF_A_T3T2_WQ.wav', 'path': 'resources/audio/IF/077_IF_A_T3T2_WQ.wav'},
    {'name': 'resources/audio/IF/078_IF_A_T3T2_IQ.wav', 'path': 'resources/audio/IF/078_IF_A_T3T2_IQ.wav'},
    {'name': 'resources/audio/IF/079_IF_A_T3T2_MQ.wav', 'path': 'resources/audio/IF/079_IF_A_T3T2_MQ.wav'},
    {'name': 'resources/audio/IF/080_IF_A_T3T2_FQ.wav', 'path': 'resources/audio/IF/080_IF_A_T3T2_FQ.wav'},
    {'name': 'resources/audio/IF/081_IF_A_T3T3_WS.wav', 'path': 'resources/audio/IF/081_IF_A_T3T3_WS.wav'},
    {'name': 'resources/audio/IF/082_IF_A_T3T3_IS.wav', 'path': 'resources/audio/IF/082_IF_A_T3T3_IS.wav'},
    {'name': 'resources/audio/IF/083_IF_A_T3T3_MS.wav', 'path': 'resources/audio/IF/083_IF_A_T3T3_MS.wav'},
    {'name': 'resources/audio/IF/084_IF_A_T3T3_FS.wav', 'path': 'resources/audio/IF/084_IF_A_T3T3_FS.wav'},
    {'name': 'resources/audio/IF/085_IF_A_T3T3_WQ.wav', 'path': 'resources/audio/IF/085_IF_A_T3T3_WQ.wav'},
    {'name': 'resources/audio/IF/086_IF_A_T3T3_IQ.wav', 'path': 'resources/audio/IF/086_IF_A_T3T3_IQ.wav'},
    {'name': 'resources/audio/IF/087_IF_A_T3T3_MQ.wav', 'path': 'resources/audio/IF/087_IF_A_T3T3_MQ.wav'},
    {'name': 'resources/audio/IF/088_IF_A_T3T3_FQ.wav', 'path': 'resources/audio/IF/088_IF_A_T3T3_FQ.wav'},
    {'name': 'resources/audio/IF/089_IF_A_T3T4_WS.wav', 'path': 'resources/audio/IF/089_IF_A_T3T4_WS.wav'},
    {'name': 'resources/audio/IF/090_IF_A_T3T4_IS.wav', 'path': 'resources/audio/IF/090_IF_A_T3T4_IS.wav'},
    {'name': 'resources/audio/IF/091_IF_A_T3T4_MS.wav', 'path': 'resources/audio/IF/091_IF_A_T3T4_MS.wav'},
    {'name': 'resources/audio/IF/092_IF_A_T3T4_FS.wav', 'path': 'resources/audio/IF/092_IF_A_T3T4_FS.wav'},
    {'name': 'resources/audio/IF/093_IF_A_T3T4_WQ.wav', 'path': 'resources/audio/IF/093_IF_A_T3T4_WQ.wav'},
    {'name': 'resources/audio/IF/094_IF_A_T3T4_IQ.wav', 'path': 'resources/audio/IF/094_IF_A_T3T4_IQ.wav'},
    {'name': 'resources/audio/IF/095_IF_A_T3T4_MQ.wav', 'path': 'resources/audio/IF/095_IF_A_T3T4_MQ.wav'},
    {'name': 'resources/audio/IF/096_IF_A_T3T4_FQ.wav', 'path': 'resources/audio/IF/096_IF_A_T3T4_FQ.wav'},
    {'name': 'resources/audio/IF/097_IF_A_T4T1_WS.wav', 'path': 'resources/audio/IF/097_IF_A_T4T1_WS.wav'},
    {'name': 'resources/audio/IF/098_IF_A_T4T1_IS.wav', 'path': 'resources/audio/IF/098_IF_A_T4T1_IS.wav'},
    {'name': 'resources/audio/IF/099_IF_A_T4T1_MS.wav', 'path': 'resources/audio/IF/099_IF_A_T4T1_MS.wav'},
    {'name': 'resources/audio/IF/100_IF_A_T4T1_FS.wav', 'path': 'resources/audio/IF/100_IF_A_T4T1_FS.wav'},
    {'name': 'resources/audio/IF/101_IF_A_T4T1_WQ.wav', 'path': 'resources/audio/IF/101_IF_A_T4T1_WQ.wav'},
    {'name': 'resources/audio/IF/102_IF_A_T4T1_IQ.wav', 'path': 'resources/audio/IF/102_IF_A_T4T1_IQ.wav'},
    {'name': 'resources/audio/IF/103_IF_A_T4T1_MQ.wav', 'path': 'resources/audio/IF/103_IF_A_T4T1_MQ.wav'},
    {'name': 'resources/audio/IF/104_IF_A_T4T1_FQ.wav', 'path': 'resources/audio/IF/104_IF_A_T4T1_FQ.wav'},
    {'name': 'resources/audio/IF/105_IF_A_T4T2_WS.wav', 'path': 'resources/audio/IF/105_IF_A_T4T2_WS.wav'},
    {'name': 'resources/audio/IF/106_IF_A_T4T2_IS.wav', 'path': 'resources/audio/IF/106_IF_A_T4T2_IS.wav'},
    {'name': 'resources/audio/IF/107_IF_A_T4T2_MS.wav', 'path': 'resources/audio/IF/107_IF_A_T4T2_MS.wav'},
    {'name': 'resources/audio/IF/108_IF_A_T4T2_FS.wav', 'path': 'resources/audio/IF/108_IF_A_T4T2_FS.wav'},
    {'name': 'resources/audio/IF/109_IF_A_T4T2_WQ.wav', 'path': 'resources/audio/IF/109_IF_A_T4T2_WQ.wav'},
    {'name': 'resources/audio/IF/110_IF_A_T4T2_IQ.wav', 'path': 'resources/audio/IF/110_IF_A_T4T2_IQ.wav'},
    {'name': 'resources/audio/IF/111_IF_A_T4T2_MQ.wav', 'path': 'resources/audio/IF/111_IF_A_T4T2_MQ.wav'},
    {'name': 'resources/audio/IF/112_IF_A_T4T2_FQ.wav', 'path': 'resources/audio/IF/112_IF_A_T4T2_FQ.wav'},
    {'name': 'resources/audio/IF/113_IF_A_T4T3_WS.wav', 'path': 'resources/audio/IF/113_IF_A_T4T3_WS.wav'},
    {'name': 'resources/audio/IF/114_IF_A_T4T3_IS.wav', 'path': 'resources/audio/IF/114_IF_A_T4T3_IS.wav'},
    {'name': 'resources/audio/IF/115_IF_A_T4T3_MS.wav', 'path': 'resources/audio/IF/115_IF_A_T4T3_MS.wav'},
    {'name': 'resources/audio/IF/116_IF_A_T4T3_FS.wav', 'path': 'resources/audio/IF/116_IF_A_T4T3_FS.wav'},
    {'name': 'resources/audio/IF/117_IF_A_T4T3_WQ.wav', 'path': 'resources/audio/IF/117_IF_A_T4T3_WQ.wav'},
    {'name': 'resources/audio/IF/118_IF_A_T4T3_IQ.wav', 'path': 'resources/audio/IF/118_IF_A_T4T3_IQ.wav'},
    {'name': 'resources/audio/IF/119_IF_A_T4T3_MQ.wav', 'path': 'resources/audio/IF/119_IF_A_T4T3_MQ.wav'},
    {'name': 'resources/audio/IF/120_IF_A_T4T3_FQ.wav', 'path': 'resources/audio/IF/120_IF_A_T4T3_FQ.wav'},
    {'name': 'resources/audio/IF/121_IF_A_T4T4_WS.wav', 'path': 'resources/audio/IF/121_IF_A_T4T4_WS.wav'},
    {'name': 'resources/audio/IF/122_IF_A_T4T4_IS.wav', 'path': 'resources/audio/IF/122_IF_A_T4T4_IS.wav'},
    {'name': 'resources/audio/IF/123_IF_A_T4T4_MS.wav', 'path': 'resources/audio/IF/123_IF_A_T4T4_MS.wav'},
    {'name': 'resources/audio/IF/124_IF_A_T4T4_FS.wav', 'path': 'resources/audio/IF/124_IF_A_T4T4_FS.wav'},
    {'name': 'resources/audio/IF/125_IF_A_T4T4_WQ.wav', 'path': 'resources/audio/IF/125_IF_A_T4T4_WQ.wav'},
    {'name': 'resources/audio/IF/126_IF_A_T4T4_IQ.wav', 'path': 'resources/audio/IF/126_IF_A_T4T4_IQ.wav'},
    {'name': 'resources/audio/IF/127_IF_A_T4T4_MQ.wav', 'path': 'resources/audio/IF/127_IF_A_T4T4_MQ.wav'},
    {'name': 'resources/audio/IF/128_IF_A_T4T4_FQ.wav', 'path': 'resources/audio/IF/128_IF_A_T4T4_FQ.wav'},
    {'name': 'resources/audio/IF/129_IF_B_T1T1_WS.wav', 'path': 'resources/audio/IF/129_IF_B_T1T1_WS.wav'},
    {'name': 'resources/audio/IF/130_IF_B_T1T1_IS.wav', 'path': 'resources/audio/IF/130_IF_B_T1T1_IS.wav'},
    {'name': 'resources/audio/IF/131_IF_B_T1T1_MS.wav', 'path': 'resources/audio/IF/131_IF_B_T1T1_MS.wav'},
    {'name': 'resources/audio/IF/132_IF_B_T1T1_FS.wav', 'path': 'resources/audio/IF/132_IF_B_T1T1_FS.wav'},
    {'name': 'resources/audio/IF/133_IF_B_T1T1_WQ.wav', 'path': 'resources/audio/IF/133_IF_B_T1T1_WQ.wav'},
    {'name': 'resources/audio/IF/134_IF_B_T1T1_IQ.wav', 'path': 'resources/audio/IF/134_IF_B_T1T1_IQ.wav'},
    {'name': 'resources/audio/IF/135_IF_B_T1T1_MQ.wav', 'path': 'resources/audio/IF/135_IF_B_T1T1_MQ.wav'},
    {'name': 'resources/audio/IF/136_IF_B_T1T1_FQ.wav', 'path': 'resources/audio/IF/136_IF_B_T1T1_FQ.wav'},
    {'name': 'resources/audio/IF/137_IF_B_T1T2_WS.wav', 'path': 'resources/audio/IF/137_IF_B_T1T2_WS.wav'},
    {'name': 'resources/audio/IF/138_IF_B_T1T2_IS.wav', 'path': 'resources/audio/IF/138_IF_B_T1T2_IS.wav'},
    {'name': 'resources/audio/IF/139_IF_B_T1T2_MS.wav', 'path': 'resources/audio/IF/139_IF_B_T1T2_MS.wav'},
    {'name': 'resources/audio/IF/140_IF_B_T1T2_FS.wav', 'path': 'resources/audio/IF/140_IF_B_T1T2_FS.wav'},
    {'name': 'resources/audio/IF/141_IF_B_T1T2_WQ.wav', 'path': 'resources/audio/IF/141_IF_B_T1T2_WQ.wav'},
    {'name': 'resources/audio/IF/142_IF_B_T1T2_IQ.wav', 'path': 'resources/audio/IF/142_IF_B_T1T2_IQ.wav'},
    {'name': 'resources/audio/IF/143_IF_B_T1T2_MQ.wav', 'path': 'resources/audio/IF/143_IF_B_T1T2_MQ.wav'},
    {'name': 'resources/audio/IF/144_IF_B_T1T2_FQ.wav', 'path': 'resources/audio/IF/144_IF_B_T1T2_FQ.wav'},
    {'name': 'resources/audio/IF/145_IF_B_T1T3_WS.wav', 'path': 'resources/audio/IF/145_IF_B_T1T3_WS.wav'},
    {'name': 'resources/audio/IF/146_IF_B_T1T3_IS.wav', 'path': 'resources/audio/IF/146_IF_B_T1T3_IS.wav'},
    {'name': 'resources/audio/IF/147_IF_B_T1T3_MS.wav', 'path': 'resources/audio/IF/147_IF_B_T1T3_MS.wav'},
    {'name': 'resources/audio/IF/148_IF_B_T1T3_FS.wav', 'path': 'resources/audio/IF/148_IF_B_T1T3_FS.wav'},
    {'name': 'resources/audio/IF/149_IF_B_T1T3_WQ.wav', 'path': 'resources/audio/IF/149_IF_B_T1T3_WQ.wav'},
    {'name': 'resources/audio/IF/150_IF_B_T1T3_IQ.wav', 'path': 'resources/audio/IF/150_IF_B_T1T3_IQ.wav'},
    {'name': 'resources/audio/IF/151_IF_B_T1T3_MQ.wav', 'path': 'resources/audio/IF/151_IF_B_T1T3_MQ.wav'},
    {'name': 'resources/audio/IF/152_IF_B_T1T3_FQ.wav', 'path': 'resources/audio/IF/152_IF_B_T1T3_FQ.wav'},
    {'name': 'resources/audio/IF/153_IF_B_T1T4_WS.wav', 'path': 'resources/audio/IF/153_IF_B_T1T4_WS.wav'},
    {'name': 'resources/audio/IF/154_IF_B_T1T4_IS.wav', 'path': 'resources/audio/IF/154_IF_B_T1T4_IS.wav'},
    {'name': 'resources/audio/IF/155_IF_B_T1T4_MS.wav', 'path': 'resources/audio/IF/155_IF_B_T1T4_MS.wav'},
    {'name': 'resources/audio/IF/156_IF_B_T1T4_FS.wav', 'path': 'resources/audio/IF/156_IF_B_T1T4_FS.wav'},
    {'name': 'resources/audio/IF/157_IF_B_T1T4_WQ.wav', 'path': 'resources/audio/IF/157_IF_B_T1T4_WQ.wav'},
    {'name': 'resources/audio/IF/158_IF_B_T1T4_IQ.wav', 'path': 'resources/audio/IF/158_IF_B_T1T4_IQ.wav'},
    {'name': 'resources/audio/IF/159_IF_B_T1T4_MQ.wav', 'path': 'resources/audio/IF/159_IF_B_T1T4_MQ.wav'},
    {'name': 'resources/audio/IF/160_IF_B_T1T4_FQ.wav', 'path': 'resources/audio/IF/160_IF_B_T1T4_FQ.wav'},
    {'name': 'resources/audio/IF/161_IF_B_T2T1_WS.wav', 'path': 'resources/audio/IF/161_IF_B_T2T1_WS.wav'},
    {'name': 'resources/audio/IF/162_IF_B_T2T1_IS.wav', 'path': 'resources/audio/IF/162_IF_B_T2T1_IS.wav'},
    {'name': 'resources/audio/IF/163_IF_B_T2T1_MS.wav', 'path': 'resources/audio/IF/163_IF_B_T2T1_MS.wav'},
    {'name': 'resources/audio/IF/164_IF_B_T2T1_FS.wav', 'path': 'resources/audio/IF/164_IF_B_T2T1_FS.wav'},
    {'name': 'resources/audio/IF/165_IF_B_T2T1_WQ.wav', 'path': 'resources/audio/IF/165_IF_B_T2T1_WQ.wav'},
    {'name': 'resources/audio/IF/166_IF_B_T2T1_IQ.wav', 'path': 'resources/audio/IF/166_IF_B_T2T1_IQ.wav'},
    {'name': 'resources/audio/IF/167_IF_B_T2T1_MQ.wav', 'path': 'resources/audio/IF/167_IF_B_T2T1_MQ.wav'},
    {'name': 'resources/audio/IF/168_IF_B_T2T1_FQ.wav', 'path': 'resources/audio/IF/168_IF_B_T2T1_FQ.wav'},
    {'name': 'resources/audio/IF/169_IF_B_T2T2_WS.wav', 'path': 'resources/audio/IF/169_IF_B_T2T2_WS.wav'},
    {'name': 'resources/audio/IF/170_IF_B_T2T2_IS.wav', 'path': 'resources/audio/IF/170_IF_B_T2T2_IS.wav'},
    {'name': 'resources/audio/IF/171_IF_B_T2T2_MS.wav', 'path': 'resources/audio/IF/171_IF_B_T2T2_MS.wav'},
    {'name': 'resources/audio/IF/172_IF_B_T2T2_FS.wav', 'path': 'resources/audio/IF/172_IF_B_T2T2_FS.wav'},
    {'name': 'resources/audio/IF/173_IF_B_T2T2_WQ.wav', 'path': 'resources/audio/IF/173_IF_B_T2T2_WQ.wav'},
    {'name': 'resources/audio/IF/174_IF_B_T2T2_IQ.wav', 'path': 'resources/audio/IF/174_IF_B_T2T2_IQ.wav'},
    {'name': 'resources/audio/IF/175_IF_B_T2T2_MQ.wav', 'path': 'resources/audio/IF/175_IF_B_T2T2_MQ.wav'},
    {'name': 'resources/audio/IF/176_IF_B_T2T2_FQ.wav', 'path': 'resources/audio/IF/176_IF_B_T2T2_FQ.wav'},
    {'name': 'resources/audio/IF/177_IF_B_T2T3_WS.wav', 'path': 'resources/audio/IF/177_IF_B_T2T3_WS.wav'},
    {'name': 'resources/audio/IF/178_IF_B_T2T3_IS.wav', 'path': 'resources/audio/IF/178_IF_B_T2T3_IS.wav'},
    {'name': 'resources/audio/IF/179_IF_B_T2T3_MS.wav', 'path': 'resources/audio/IF/179_IF_B_T2T3_MS.wav'},
    {'name': 'resources/audio/IF/180_IF_B_T2T3_FS.wav', 'path': 'resources/audio/IF/180_IF_B_T2T3_FS.wav'},
    {'name': 'resources/audio/IF/181_IF_B_T2T3_WQ.wav', 'path': 'resources/audio/IF/181_IF_B_T2T3_WQ.wav'},
    {'name': 'resources/audio/IF/182_IF_B_T2T3_IQ.wav', 'path': 'resources/audio/IF/182_IF_B_T2T3_IQ.wav'},
    {'name': 'resources/audio/IF/183_IF_B_T2T3_MQ.wav', 'path': 'resources/audio/IF/183_IF_B_T2T3_MQ.wav'},
    {'name': 'resources/audio/IF/184_IF_B_T2T3_FQ.wav', 'path': 'resources/audio/IF/184_IF_B_T2T3_FQ.wav'},
    {'name': 'resources/audio/IF/185_IF_B_T2T4_WS.wav', 'path': 'resources/audio/IF/185_IF_B_T2T4_WS.wav'},
    {'name': 'resources/audio/IF/186_IF_B_T2T4_IS.wav', 'path': 'resources/audio/IF/186_IF_B_T2T4_IS.wav'},
    {'name': 'resources/audio/IF/187_IF_B_T2T4_MS.wav', 'path': 'resources/audio/IF/187_IF_B_T2T4_MS.wav'},
    {'name': 'resources/audio/IF/188_IF_B_T2T4_FS.wav', 'path': 'resources/audio/IF/188_IF_B_T2T4_FS.wav'},
    {'name': 'resources/audio/IF/189_IF_B_T2T4_WQ.wav', 'path': 'resources/audio/IF/189_IF_B_T2T4_WQ.wav'},
    {'name': 'resources/audio/IF/190_IF_B_T2T4_IQ.wav', 'path': 'resources/audio/IF/190_IF_B_T2T4_IQ.wav'},
    {'name': 'resources/audio/IF/191_IF_B_T2T4_MQ.wav', 'path': 'resources/audio/IF/191_IF_B_T2T4_MQ.wav'},
    {'name': 'resources/audio/IF/192_IF_B_T2T4_FQ.wav', 'path': 'resources/audio/IF/192_IF_B_T2T4_FQ.wav'},
    {'name': 'resources/audio/IF/193_IF_B_T3T1_WS.wav', 'path': 'resources/audio/IF/193_IF_B_T3T1_WS.wav'},
    {'name': 'resources/audio/IF/194_IF_B_T3T1_IS.wav', 'path': 'resources/audio/IF/194_IF_B_T3T1_IS.wav'},
    {'name': 'resources/audio/IF/195_IF_B_T3T1_MS.wav', 'path': 'resources/audio/IF/195_IF_B_T3T1_MS.wav'},
    {'name': 'resources/audio/IF/196_IF_B_T3T1_FS.wav', 'path': 'resources/audio/IF/196_IF_B_T3T1_FS.wav'},
    {'name': 'resources/audio/IF/197_IF_B_T3T1_WQ.wav', 'path': 'resources/audio/IF/197_IF_B_T3T1_WQ.wav'},
    {'name': 'resources/audio/IF/198_IF_B_T3T1_IQ.wav', 'path': 'resources/audio/IF/198_IF_B_T3T1_IQ.wav'},
    {'name': 'resources/audio/IF/199_IF_B_T3T1_MQ.wav', 'path': 'resources/audio/IF/199_IF_B_T3T1_MQ.wav'},
    {'name': 'resources/audio/IF/200_IF_B_T3T1_FQ.wav', 'path': 'resources/audio/IF/200_IF_B_T3T1_FQ.wav'},
    {'name': 'resources/audio/IF/201_IF_B_T3T2_WS.wav', 'path': 'resources/audio/IF/201_IF_B_T3T2_WS.wav'},
    {'name': 'resources/audio/IF/202_IF_B_T3T2_IS.wav', 'path': 'resources/audio/IF/202_IF_B_T3T2_IS.wav'},
    {'name': 'resources/audio/IF/203_IF_B_T3T2_MS.wav', 'path': 'resources/audio/IF/203_IF_B_T3T2_MS.wav'},
    {'name': 'resources/audio/IF/204_IF_B_T3T2_FS.wav', 'path': 'resources/audio/IF/204_IF_B_T3T2_FS.wav'},
    {'name': 'resources/audio/IF/205_IF_B_T3T2_WQ.wav', 'path': 'resources/audio/IF/205_IF_B_T3T2_WQ.wav'},
    {'name': 'resources/audio/IF/206_IF_B_T3T2_IQ.wav', 'path': 'resources/audio/IF/206_IF_B_T3T2_IQ.wav'},
    {'name': 'resources/audio/IF/207_IF_B_T3T2_MQ.wav', 'path': 'resources/audio/IF/207_IF_B_T3T2_MQ.wav'},
    {'name': 'resources/audio/IF/208_IF_B_T3T2_FQ.wav', 'path': 'resources/audio/IF/208_IF_B_T3T2_FQ.wav'},
    {'name': 'resources/audio/IF/209_IF_B_T3T3_WS.wav', 'path': 'resources/audio/IF/209_IF_B_T3T3_WS.wav'},
    {'name': 'resources/audio/IF/210_IF_B_T3T3_IS.wav', 'path': 'resources/audio/IF/210_IF_B_T3T3_IS.wav'},
    {'name': 'resources/audio/IF/211_IF_B_T3T3_MS.wav', 'path': 'resources/audio/IF/211_IF_B_T3T3_MS.wav'},
    {'name': 'resources/audio/IF/212_IF_B_T3T3_FS.wav', 'path': 'resources/audio/IF/212_IF_B_T3T3_FS.wav'},
    {'name': 'resources/audio/IF/213_IF_B_T3T3_WQ.wav', 'path': 'resources/audio/IF/213_IF_B_T3T3_WQ.wav'},
    {'name': 'resources/audio/IF/214_IF_B_T3T3_IQ.wav', 'path': 'resources/audio/IF/214_IF_B_T3T3_IQ.wav'},
    {'name': 'resources/audio/IF/215_IF_B_T3T3_MQ.wav', 'path': 'resources/audio/IF/215_IF_B_T3T3_MQ.wav'},
    {'name': 'resources/audio/IF/216_IF_B_T3T3_FQ.wav', 'path': 'resources/audio/IF/216_IF_B_T3T3_FQ.wav'},
    {'name': 'resources/audio/IF/217_IF_B_T3T4_WS.wav', 'path': 'resources/audio/IF/217_IF_B_T3T4_WS.wav'},
    {'name': 'resources/audio/IF/218_IF_B_T3T4_IS.wav', 'path': 'resources/audio/IF/218_IF_B_T3T4_IS.wav'},
    {'name': 'resources/audio/IF/219_IF_B_T3T4_MS.wav', 'path': 'resources/audio/IF/219_IF_B_T3T4_MS.wav'},
    {'name': 'resources/audio/IF/220_IF_B_T3T4_FS.wav', 'path': 'resources/audio/IF/220_IF_B_T3T4_FS.wav'},
    {'name': 'resources/audio/IF/221_IF_B_T3T4_WQ.wav', 'path': 'resources/audio/IF/221_IF_B_T3T4_WQ.wav'},
    {'name': 'resources/audio/IF/222_IF_B_T3T4_IQ.wav', 'path': 'resources/audio/IF/222_IF_B_T3T4_IQ.wav'},
    {'name': 'resources/audio/IF/223_IF_B_T3T4_MQ.wav', 'path': 'resources/audio/IF/223_IF_B_T3T4_MQ.wav'},
    {'name': 'resources/audio/IF/224_IF_B_T3T4_FQ.wav', 'path': 'resources/audio/IF/224_IF_B_T3T4_FQ.wav'},
    {'name': 'resources/audio/IF/225_IF_B_T4T1_WS.wav', 'path': 'resources/audio/IF/225_IF_B_T4T1_WS.wav'},
    {'name': 'resources/audio/IF/226_IF_B_T4T1_IS.wav', 'path': 'resources/audio/IF/226_IF_B_T4T1_IS.wav'},
    {'name': 'resources/audio/IF/227_IF_B_T4T1_MS.wav', 'path': 'resources/audio/IF/227_IF_B_T4T1_MS.wav'},
    {'name': 'resources/audio/IF/228_IF_B_T4T1_FS.wav', 'path': 'resources/audio/IF/228_IF_B_T4T1_FS.wav'},
    {'name': 'resources/audio/IF/229_IF_B_T4T1_WQ.wav', 'path': 'resources/audio/IF/229_IF_B_T4T1_WQ.wav'},
    {'name': 'resources/audio/IF/230_IF_B_T4T1_IQ.wav', 'path': 'resources/audio/IF/230_IF_B_T4T1_IQ.wav'},
    {'name': 'resources/audio/IF/231_IF_B_T4T1_MQ.wav', 'path': 'resources/audio/IF/231_IF_B_T4T1_MQ.wav'},
    {'name': 'resources/audio/IF/232_IF_B_T4T1_FQ.wav', 'path': 'resources/audio/IF/232_IF_B_T4T1_FQ.wav'},
    {'name': 'resources/audio/IF/233_IF_B_T4T2_WS.wav', 'path': 'resources/audio/IF/233_IF_B_T4T2_WS.wav'},
    {'name': 'resources/audio/IF/234_IF_B_T4T2_IS.wav', 'path': 'resources/audio/IF/234_IF_B_T4T2_IS.wav'},
    {'name': 'resources/audio/IF/235_IF_B_T4T2_MS.wav', 'path': 'resources/audio/IF/235_IF_B_T4T2_MS.wav'},
    {'name': 'resources/audio/IF/236_IF_B_T4T2_FS.wav', 'path': 'resources/audio/IF/236_IF_B_T4T2_FS.wav'},
    {'name': 'resources/audio/IF/237_IF_B_T4T2_WQ.wav', 'path': 'resources/audio/IF/237_IF_B_T4T2_WQ.wav'},
    {'name': 'resources/audio/IF/238_IF_B_T4T2_IQ.wav', 'path': 'resources/audio/IF/238_IF_B_T4T2_IQ.wav'},
    {'name': 'resources/audio/IF/239_IF_B_T4T2_MQ.wav', 'path': 'resources/audio/IF/239_IF_B_T4T2_MQ.wav'},
    {'name': 'resources/audio/IF/240_IF_B_T4T2_FQ.wav', 'path': 'resources/audio/IF/240_IF_B_T4T2_FQ.wav'},
    {'name': 'resources/audio/IF/241_IF_B_T4T3_WS.wav', 'path': 'resources/audio/IF/241_IF_B_T4T3_WS.wav'},
    {'name': 'resources/audio/IF/242_IF_B_T4T3_IS.wav', 'path': 'resources/audio/IF/242_IF_B_T4T3_IS.wav'},
    {'name': 'resources/audio/IF/243_IF_B_T4T3_MS.wav', 'path': 'resources/audio/IF/243_IF_B_T4T3_MS.wav'},
    {'name': 'resources/audio/IF/244_IF_B_T4T3_FS.wav', 'path': 'resources/audio/IF/244_IF_B_T4T3_FS.wav'},
    {'name': 'resources/audio/IF/245_IF_B_T4T3_WQ.wav', 'path': 'resources/audio/IF/245_IF_B_T4T3_WQ.wav'},
    {'name': 'resources/audio/IF/246_IF_B_T4T3_IQ.wav', 'path': 'resources/audio/IF/246_IF_B_T4T3_IQ.wav'},
    {'name': 'resources/audio/IF/247_IF_B_T4T3_MQ.wav', 'path': 'resources/audio/IF/247_IF_B_T4T3_MQ.wav'},
    {'name': 'resources/audio/IF/248_IF_B_T4T3_FQ.wav', 'path': 'resources/audio/IF/248_IF_B_T4T3_FQ.wav'},
    {'name': 'resources/audio/IF/249_IF_B_T4T4_WS.wav', 'path': 'resources/audio/IF/249_IF_B_T4T4_WS.wav'},
    {'name': 'resources/audio/IF/250_IF_B_T4T4_IS.wav', 'path': 'resources/audio/IF/250_IF_B_T4T4_IS.wav'},
    {'name': 'resources/audio/IF/251_IF_B_T4T4_MS.wav', 'path': 'resources/audio/IF/251_IF_B_T4T4_MS.wav'},
    {'name': 'resources/audio/IF/252_IF_B_T4T4_FS.wav', 'path': 'resources/audio/IF/252_IF_B_T4T4_FS.wav'},
    {'name': 'resources/audio/IF/253_IF_B_T4T4_WQ.wav', 'path': 'resources/audio/IF/253_IF_B_T4T4_WQ.wav'},
    {'name': 'resources/audio/IF/254_IF_B_T4T4_IQ.wav', 'path': 'resources/audio/IF/254_IF_B_T4T4_IQ.wav'},
    {'name': 'resources/audio/IF/255_IF_B_T4T4_MQ.wav', 'path': 'resources/audio/IF/255_IF_B_T4T4_MQ.wav'},
    {'name': 'resources/audio/IF/256_IF_B_T4T4_FQ.wav', 'path': 'resources/audio/IF/256_IF_B_T4T4_FQ.wav'},
    {'name': 'resources/audio/IF/257_IF_C_T1T1_WS.wav', 'path': 'resources/audio/IF/257_IF_C_T1T1_WS.wav'},
    {'name': 'resources/audio/IF/258_IF_C_T1T1_IS.wav', 'path': 'resources/audio/IF/258_IF_C_T1T1_IS.wav'},
    {'name': 'resources/audio/IF/259_IF_C_T1T1_MS.wav', 'path': 'resources/audio/IF/259_IF_C_T1T1_MS.wav'},
    {'name': 'resources/audio/IF/260_IF_C_T1T1_FS.wav', 'path': 'resources/audio/IF/260_IF_C_T1T1_FS.wav'},
    {'name': 'resources/audio/IF/261_IF_C_T1T1_WQ.wav', 'path': 'resources/audio/IF/261_IF_C_T1T1_WQ.wav'},
    {'name': 'resources/audio/IF/262_IF_C_T1T1_IQ.wav', 'path': 'resources/audio/IF/262_IF_C_T1T1_IQ.wav'},
    {'name': 'resources/audio/IF/263_IF_C_T1T1_MQ.wav', 'path': 'resources/audio/IF/263_IF_C_T1T1_MQ.wav'},
    {'name': 'resources/audio/IF/264_IF_C_T1T1_FQ.wav', 'path': 'resources/audio/IF/264_IF_C_T1T1_FQ.wav'},
    {'name': 'resources/audio/IF/265_IF_C_T1T2_WS.wav', 'path': 'resources/audio/IF/265_IF_C_T1T2_WS.wav'},
    {'name': 'resources/audio/IF/266_IF_C_T1T2_IS.wav', 'path': 'resources/audio/IF/266_IF_C_T1T2_IS.wav'},
    {'name': 'resources/audio/IF/267_IF_C_T1T2_MS.wav', 'path': 'resources/audio/IF/267_IF_C_T1T2_MS.wav'},
    {'name': 'resources/audio/IF/268_IF_C_T1T2_FS.wav', 'path': 'resources/audio/IF/268_IF_C_T1T2_FS.wav'},
    {'name': 'resources/audio/IF/269_IF_C_T1T2_WQ.wav', 'path': 'resources/audio/IF/269_IF_C_T1T2_WQ.wav'},
    {'name': 'resources/audio/IF/270_IF_C_T1T2_IQ.wav', 'path': 'resources/audio/IF/270_IF_C_T1T2_IQ.wav'},
    {'name': 'resources/audio/IF/271_IF_C_T1T2_MQ.wav', 'path': 'resources/audio/IF/271_IF_C_T1T2_MQ.wav'},
    {'name': 'resources/audio/IF/272_IF_C_T1T2_FQ.wav', 'path': 'resources/audio/IF/272_IF_C_T1T2_FQ.wav'},
    {'name': 'resources/audio/IF/273_IF_C_T1T3_WS.wav', 'path': 'resources/audio/IF/273_IF_C_T1T3_WS.wav'},
    {'name': 'resources/audio/IF/274_IF_C_T1T3_IS.wav', 'path': 'resources/audio/IF/274_IF_C_T1T3_IS.wav'},
    {'name': 'resources/audio/IF/275_IF_C_T1T3_MS.wav', 'path': 'resources/audio/IF/275_IF_C_T1T3_MS.wav'},
    {'name': 'resources/audio/IF/276_IF_C_T1T3_FS.wav', 'path': 'resources/audio/IF/276_IF_C_T1T3_FS.wav'},
    {'name': 'resources/audio/IF/277_IF_C_T1T3_WQ.wav', 'path': 'resources/audio/IF/277_IF_C_T1T3_WQ.wav'},
    {'name': 'resources/audio/IF/278_IF_C_T1T3_IQ.wav', 'path': 'resources/audio/IF/278_IF_C_T1T3_IQ.wav'},
    {'name': 'resources/audio/IF/279_IF_C_T1T3_MQ.wav', 'path': 'resources/audio/IF/279_IF_C_T1T3_MQ.wav'},
    {'name': 'resources/audio/IF/280_IF_C_T1T3_FQ.wav', 'path': 'resources/audio/IF/280_IF_C_T1T3_FQ.wav'},
    {'name': 'resources/audio/IF/281_IF_C_T1T4_WS.wav', 'path': 'resources/audio/IF/281_IF_C_T1T4_WS.wav'},
    {'name': 'resources/audio/IF/282_IF_C_T1T4_IS.wav', 'path': 'resources/audio/IF/282_IF_C_T1T4_IS.wav'},
    {'name': 'resources/audio/IF/283_IF_C_T1T4_MS.wav', 'path': 'resources/audio/IF/283_IF_C_T1T4_MS.wav'},
    {'name': 'resources/audio/IF/284_IF_C_T1T4_FS.wav', 'path': 'resources/audio/IF/284_IF_C_T1T4_FS.wav'},
    {'name': 'resources/audio/IF/285_IF_C_T1T4_WQ.wav', 'path': 'resources/audio/IF/285_IF_C_T1T4_WQ.wav'},
    {'name': 'resources/audio/IF/286_IF_C_T1T4_IQ.wav', 'path': 'resources/audio/IF/286_IF_C_T1T4_IQ.wav'},
    {'name': 'resources/audio/IF/287_IF_C_T1T4_MQ.wav', 'path': 'resources/audio/IF/287_IF_C_T1T4_MQ.wav'},
    {'name': 'resources/audio/IF/288_IF_C_T1T4_FQ.wav', 'path': 'resources/audio/IF/288_IF_C_T1T4_FQ.wav'},
    {'name': 'resources/audio/IF/289_IF_C_T2T1_WS.wav', 'path': 'resources/audio/IF/289_IF_C_T2T1_WS.wav'},
    {'name': 'resources/audio/IF/290_IF_C_T2T1_IS.wav', 'path': 'resources/audio/IF/290_IF_C_T2T1_IS.wav'},
    {'name': 'resources/audio/IF/291_IF_C_T2T1_MS.wav', 'path': 'resources/audio/IF/291_IF_C_T2T1_MS.wav'},
    {'name': 'resources/audio/IF/292_IF_C_T2T1_FS.wav', 'path': 'resources/audio/IF/292_IF_C_T2T1_FS.wav'},
    {'name': 'resources/audio/IF/293_IF_C_T2T1_WQ.wav', 'path': 'resources/audio/IF/293_IF_C_T2T1_WQ.wav'},
    {'name': 'resources/audio/IF/294_IF_C_T2T1_IQ.wav', 'path': 'resources/audio/IF/294_IF_C_T2T1_IQ.wav'},
    {'name': 'resources/audio/IF/295_IF_C_T2T1_MQ.wav', 'path': 'resources/audio/IF/295_IF_C_T2T1_MQ.wav'},
    {'name': 'resources/audio/IF/296_IF_C_T2T1_FQ.wav', 'path': 'resources/audio/IF/296_IF_C_T2T1_FQ.wav'},
    {'name': 'resources/audio/IF/297_IF_C_T2T2_WS.wav', 'path': 'resources/audio/IF/297_IF_C_T2T2_WS.wav'},
    {'name': 'resources/audio/IF/298_IF_C_T2T2_IS.wav', 'path': 'resources/audio/IF/298_IF_C_T2T2_IS.wav'},
    {'name': 'resources/audio/IF/299_IF_C_T2T2_MS.wav', 'path': 'resources/audio/IF/299_IF_C_T2T2_MS.wav'},
    {'name': 'resources/audio/IF/300_IF_C_T2T2_FS.wav', 'path': 'resources/audio/IF/300_IF_C_T2T2_FS.wav'},
    {'name': 'resources/audio/IF/301_IF_C_T2T2_WQ.wav', 'path': 'resources/audio/IF/301_IF_C_T2T2_WQ.wav'},
    {'name': 'resources/audio/IF/302_IF_C_T2T2_IQ.wav', 'path': 'resources/audio/IF/302_IF_C_T2T2_IQ.wav'},
    {'name': 'resources/audio/IF/303_IF_C_T2T2_MQ.wav', 'path': 'resources/audio/IF/303_IF_C_T2T2_MQ.wav'},
    {'name': 'resources/audio/IF/304_IF_C_T2T2_FQ.wav', 'path': 'resources/audio/IF/304_IF_C_T2T2_FQ.wav'},
    {'name': 'resources/audio/IF/305_IF_C_T2T3_WS.wav', 'path': 'resources/audio/IF/305_IF_C_T2T3_WS.wav'},
    {'name': 'resources/audio/IF/306_IF_C_T2T3_IS.wav', 'path': 'resources/audio/IF/306_IF_C_T2T3_IS.wav'},
    {'name': 'resources/audio/IF/307_IF_C_T2T3_MS.wav', 'path': 'resources/audio/IF/307_IF_C_T2T3_MS.wav'},
    {'name': 'resources/audio/IF/308_IF_C_T2T3_FS.wav', 'path': 'resources/audio/IF/308_IF_C_T2T3_FS.wav'},
    {'name': 'resources/audio/IF/309_IF_C_T2T3_WQ.wav', 'path': 'resources/audio/IF/309_IF_C_T2T3_WQ.wav'},
    {'name': 'resources/audio/IF/310_IF_C_T2T3_IQ.wav', 'path': 'resources/audio/IF/310_IF_C_T2T3_IQ.wav'},
    {'name': 'resources/audio/IF/311_IF_C_T2T3_MQ.wav', 'path': 'resources/audio/IF/311_IF_C_T2T3_MQ.wav'},
    {'name': 'resources/audio/IF/312_IF_C_T2T3_FQ.wav', 'path': 'resources/audio/IF/312_IF_C_T2T3_FQ.wav'},
    {'name': 'resources/audio/IF/313_IF_C_T2T4_WS.wav', 'path': 'resources/audio/IF/313_IF_C_T2T4_WS.wav'},
    {'name': 'resources/audio/IF/314_IF_C_T2T4_IS.wav', 'path': 'resources/audio/IF/314_IF_C_T2T4_IS.wav'},
    {'name': 'resources/audio/IF/315_IF_C_T2T4_MS.wav', 'path': 'resources/audio/IF/315_IF_C_T2T4_MS.wav'},
    {'name': 'resources/audio/IF/316_IF_C_T2T4_FS.wav', 'path': 'resources/audio/IF/316_IF_C_T2T4_FS.wav'},
    {'name': 'resources/audio/IF/317_IF_C_T2T4_WQ.wav', 'path': 'resources/audio/IF/317_IF_C_T2T4_WQ.wav'},
    {'name': 'resources/audio/IF/318_IF_C_T2T4_IQ.wav', 'path': 'resources/audio/IF/318_IF_C_T2T4_IQ.wav'},
    {'name': 'resources/audio/IF/319_IF_C_T2T4_MQ.wav', 'path': 'resources/audio/IF/319_IF_C_T2T4_MQ.wav'},
    {'name': 'resources/audio/IF/320_IF_C_T2T4_FQ.wav', 'path': 'resources/audio/IF/320_IF_C_T2T4_FQ.wav'},
    {'name': 'resources/audio/IF/321_IF_C_T3T1_WS.wav', 'path': 'resources/audio/IF/321_IF_C_T3T1_WS.wav'},
    {'name': 'resources/audio/IF/322_IF_C_T3T1_IS.wav', 'path': 'resources/audio/IF/322_IF_C_T3T1_IS.wav'},
    {'name': 'resources/audio/IF/323_IF_C_T3T1_MS.wav', 'path': 'resources/audio/IF/323_IF_C_T3T1_MS.wav'},
    {'name': 'resources/audio/IF/324_IF_C_T3T1_FS.wav', 'path': 'resources/audio/IF/324_IF_C_T3T1_FS.wav'},
    {'name': 'resources/audio/IF/325_IF_C_T3T1_WQ.wav', 'path': 'resources/audio/IF/325_IF_C_T3T1_WQ.wav'},
    {'name': 'resources/audio/IF/326_IF_C_T3T1_IQ.wav', 'path': 'resources/audio/IF/326_IF_C_T3T1_IQ.wav'},
    {'name': 'resources/audio/IF/327_IF_C_T3T1_MQ.wav', 'path': 'resources/audio/IF/327_IF_C_T3T1_MQ.wav'},
    {'name': 'resources/audio/IF/328_IF_C_T3T1_FQ.wav', 'path': 'resources/audio/IF/328_IF_C_T3T1_FQ.wav'},
    {'name': 'resources/audio/IF/329_IF_C_T3T2_WS.wav', 'path': 'resources/audio/IF/329_IF_C_T3T2_WS.wav'},
    {'name': 'resources/audio/IF/330_IF_C_T3T2_IS.wav', 'path': 'resources/audio/IF/330_IF_C_T3T2_IS.wav'},
    {'name': 'resources/audio/IF/331_IF_C_T3T2_MS.wav', 'path': 'resources/audio/IF/331_IF_C_T3T2_MS.wav'},
    {'name': 'resources/audio/IF/332_IF_C_T3T2_FS.wav', 'path': 'resources/audio/IF/332_IF_C_T3T2_FS.wav'},
    {'name': 'resources/audio/IF/333_IF_C_T3T2_WQ.wav', 'path': 'resources/audio/IF/333_IF_C_T3T2_WQ.wav'},
    {'name': 'resources/audio/IF/334_IF_C_T3T2_IQ.wav', 'path': 'resources/audio/IF/334_IF_C_T3T2_IQ.wav'},
    {'name': 'resources/audio/IF/335_IF_C_T3T2_MQ.wav', 'path': 'resources/audio/IF/335_IF_C_T3T2_MQ.wav'},
    {'name': 'resources/audio/IF/336_IF_C_T3T2_FQ.wav', 'path': 'resources/audio/IF/336_IF_C_T3T2_FQ.wav'},
    {'name': 'resources/audio/IF/337_IF_C_T3T3_WS.wav', 'path': 'resources/audio/IF/337_IF_C_T3T3_WS.wav'},
    {'name': 'resources/audio/IF/338_IF_C_T3T3_IS.wav', 'path': 'resources/audio/IF/338_IF_C_T3T3_IS.wav'},
    {'name': 'resources/audio/IF/339_IF_C_T3T3_MS.wav', 'path': 'resources/audio/IF/339_IF_C_T3T3_MS.wav'},
    {'name': 'resources/audio/IF/340_IF_C_T3T3_FS.wav', 'path': 'resources/audio/IF/340_IF_C_T3T3_FS.wav'},
    {'name': 'resources/audio/IF/341_IF_C_T3T3_WQ.wav', 'path': 'resources/audio/IF/341_IF_C_T3T3_WQ.wav'},
    {'name': 'resources/audio/IF/342_IF_C_T3T3_IQ.wav', 'path': 'resources/audio/IF/342_IF_C_T3T3_IQ.wav'},
    {'name': 'resources/audio/IF/343_IF_C_T3T3_MQ.wav', 'path': 'resources/audio/IF/343_IF_C_T3T3_MQ.wav'},
    {'name': 'resources/audio/IF/344_IF_C_T3T3_FQ.wav', 'path': 'resources/audio/IF/344_IF_C_T3T3_FQ.wav'},
    {'name': 'resources/audio/IF/345_IF_C_T3T4_WS.wav', 'path': 'resources/audio/IF/345_IF_C_T3T4_WS.wav'},
    {'name': 'resources/audio/IF/346_IF_C_T3T4_IS.wav', 'path': 'resources/audio/IF/346_IF_C_T3T4_IS.wav'},
    {'name': 'resources/audio/IF/347_IF_C_T3T4_MS.wav', 'path': 'resources/audio/IF/347_IF_C_T3T4_MS.wav'},
    {'name': 'resources/audio/IF/348_IF_C_T3T4_FS.wav', 'path': 'resources/audio/IF/348_IF_C_T3T4_FS.wav'},
    {'name': 'resources/audio/IF/349_IF_C_T3T4_WQ.wav', 'path': 'resources/audio/IF/349_IF_C_T3T4_WQ.wav'},
    {'name': 'resources/audio/IF/350_IF_C_T3T4_IQ.wav', 'path': 'resources/audio/IF/350_IF_C_T3T4_IQ.wav'},
    {'name': 'resources/audio/IF/351_IF_C_T3T4_MQ.wav', 'path': 'resources/audio/IF/351_IF_C_T3T4_MQ.wav'},
    {'name': 'resources/audio/IF/352_IF_C_T3T4_FQ.wav', 'path': 'resources/audio/IF/352_IF_C_T3T4_FQ.wav'},
    {'name': 'resources/audio/IF/353_IF_C_T4T1_WS.wav', 'path': 'resources/audio/IF/353_IF_C_T4T1_WS.wav'},
    {'name': 'resources/audio/IF/354_IF_C_T4T1_IS.wav', 'path': 'resources/audio/IF/354_IF_C_T4T1_IS.wav'},
    {'name': 'resources/audio/IF/355_IF_C_T4T1_MS.wav', 'path': 'resources/audio/IF/355_IF_C_T4T1_MS.wav'},
    {'name': 'resources/audio/IF/356_IF_C_T4T1_FS.wav', 'path': 'resources/audio/IF/356_IF_C_T4T1_FS.wav'},
    {'name': 'resources/audio/IF/357_IF_C_T4T1_WQ.wav', 'path': 'resources/audio/IF/357_IF_C_T4T1_WQ.wav'},
    {'name': 'resources/audio/IF/358_IF_C_T4T1_IQ.wav', 'path': 'resources/audio/IF/358_IF_C_T4T1_IQ.wav'},
    {'name': 'resources/audio/IF/359_IF_C_T4T1_MQ.wav', 'path': 'resources/audio/IF/359_IF_C_T4T1_MQ.wav'},
    {'name': 'resources/audio/IF/360_IF_C_T4T1_FQ.wav', 'path': 'resources/audio/IF/360_IF_C_T4T1_FQ.wav'},
    {'name': 'resources/audio/IF/361_IF_C_T4T2_WS.wav', 'path': 'resources/audio/IF/361_IF_C_T4T2_WS.wav'},
    {'name': 'resources/audio/IF/362_IF_C_T4T2_IS.wav', 'path': 'resources/audio/IF/362_IF_C_T4T2_IS.wav'},
    {'name': 'resources/audio/IF/363_IF_C_T4T2_MS.wav', 'path': 'resources/audio/IF/363_IF_C_T4T2_MS.wav'},
    {'name': 'resources/audio/IF/364_IF_C_T4T2_FS.wav', 'path': 'resources/audio/IF/364_IF_C_T4T2_FS.wav'},
    {'name': 'resources/audio/IF/365_IF_C_T4T2_WQ.wav', 'path': 'resources/audio/IF/365_IF_C_T4T2_WQ.wav'},
    {'name': 'resources/audio/IF/366_IF_C_T4T2_IQ.wav', 'path': 'resources/audio/IF/366_IF_C_T4T2_IQ.wav'},
    {'name': 'resources/audio/IF/367_IF_C_T4T2_MQ.wav', 'path': 'resources/audio/IF/367_IF_C_T4T2_MQ.wav'},
    {'name': 'resources/audio/IF/368_IF_C_T4T2_FQ.wav', 'path': 'resources/audio/IF/368_IF_C_T4T2_FQ.wav'},
    {'name': 'resources/audio/IF/369_IF_C_T4T3_WS.wav', 'path': 'resources/audio/IF/369_IF_C_T4T3_WS.wav'},
    {'name': 'resources/audio/IF/370_IF_C_T4T3_IS.wav', 'path': 'resources/audio/IF/370_IF_C_T4T3_IS.wav'},
    {'name': 'resources/audio/IF/371_IF_C_T4T3_MS.wav', 'path': 'resources/audio/IF/371_IF_C_T4T3_MS.wav'},
    {'name': 'resources/audio/IF/372_IF_C_T4T3_FS.wav', 'path': 'resources/audio/IF/372_IF_C_T4T3_FS.wav'},
    {'name': 'resources/audio/IF/373_IF_C_T4T3_WQ.wav', 'path': 'resources/audio/IF/373_IF_C_T4T3_WQ.wav'},
    {'name': 'resources/audio/IF/374_IF_C_T4T3_IQ.wav', 'path': 'resources/audio/IF/374_IF_C_T4T3_IQ.wav'},
    {'name': 'resources/audio/IF/375_IF_C_T4T3_MQ.wav', 'path': 'resources/audio/IF/375_IF_C_T4T3_MQ.wav'},
    {'name': 'resources/audio/IF/376_IF_C_T4T3_FQ.wav', 'path': 'resources/audio/IF/376_IF_C_T4T3_FQ.wav'},
    {'name': 'resources/audio/IF/377_IF_C_T4T4_WS.wav', 'path': 'resources/audio/IF/377_IF_C_T4T4_WS.wav'},
    {'name': 'resources/audio/IF/378_IF_C_T4T4_IS.wav', 'path': 'resources/audio/IF/378_IF_C_T4T4_IS.wav'},
    {'name': 'resources/audio/IF/379_IF_C_T4T4_MS.wav', 'path': 'resources/audio/IF/379_IF_C_T4T4_MS.wav'},
    {'name': 'resources/audio/IF/380_IF_C_T4T4_FS.wav', 'path': 'resources/audio/IF/380_IF_C_T4T4_FS.wav'},
    {'name': 'resources/audio/IF/381_IF_C_T4T4_WQ.wav', 'path': 'resources/audio/IF/381_IF_C_T4T4_WQ.wav'},
    {'name': 'resources/audio/IF/382_IF_C_T4T4_IQ.wav', 'path': 'resources/audio/IF/382_IF_C_T4T4_IQ.wav'},
    {'name': 'resources/audio/IF/383_IF_C_T4T4_MQ.wav', 'path': 'resources/audio/IF/383_IF_C_T4T4_MQ.wav'},
    {'name': 'resources/audio/IF/384_IF_C_T4T4_FQ.wav', 'path': 'resources/audio/IF/384_IF_C_T4T4_FQ.wav'},
    {'name': 'resources/audio/IF/385_IF_D_T1T1_WS.wav', 'path': 'resources/audio/IF/385_IF_D_T1T1_WS.wav'},
    {'name': 'resources/audio/IF/386_IF_D_T1T1_IS.wav', 'path': 'resources/audio/IF/386_IF_D_T1T1_IS.wav'},
    {'name': 'resources/audio/IF/387_IF_D_T1T1_MS.wav', 'path': 'resources/audio/IF/387_IF_D_T1T1_MS.wav'},
    {'name': 'resources/audio/IF/388_IF_D_T1T1_FS.wav', 'path': 'resources/audio/IF/388_IF_D_T1T1_FS.wav'},
    {'name': 'resources/audio/IF/389_IF_D_T1T1_WQ.wav', 'path': 'resources/audio/IF/389_IF_D_T1T1_WQ.wav'},
    {'name': 'resources/audio/IF/390_IF_D_T1T1_IQ.wav', 'path': 'resources/audio/IF/390_IF_D_T1T1_IQ.wav'},
    {'name': 'resources/audio/IF/391_IF_D_T1T1_MQ.wav', 'path': 'resources/audio/IF/391_IF_D_T1T1_MQ.wav'},
    {'name': 'resources/audio/IF/392_IF_D_T1T1_FQ.wav', 'path': 'resources/audio/IF/392_IF_D_T1T1_FQ.wav'},
    {'name': 'resources/audio/IF/393_IF_D_T1T2_WS.wav', 'path': 'resources/audio/IF/393_IF_D_T1T2_WS.wav'},
    {'name': 'resources/audio/IF/394_IF_D_T1T2_IS.wav', 'path': 'resources/audio/IF/394_IF_D_T1T2_IS.wav'},
    {'name': 'resources/audio/IF/395_IF_D_T1T2_MS.wav', 'path': 'resources/audio/IF/395_IF_D_T1T2_MS.wav'},
    {'name': 'resources/audio/IF/396_IF_D_T1T2_FS.wav', 'path': 'resources/audio/IF/396_IF_D_T1T2_FS.wav'},
    {'name': 'resources/audio/IF/397_IF_D_T1T2_WQ.wav', 'path': 'resources/audio/IF/397_IF_D_T1T2_WQ.wav'},
    {'name': 'resources/audio/IF/398_IF_D_T1T2_IQ.wav', 'path': 'resources/audio/IF/398_IF_D_T1T2_IQ.wav'},
    {'name': 'resources/audio/IF/399_IF_D_T1T2_MQ.wav', 'path': 'resources/audio/IF/399_IF_D_T1T2_MQ.wav'},
    {'name': 'resources/audio/IF/400_IF_D_T1T2_FQ.wav', 'path': 'resources/audio/IF/400_IF_D_T1T2_FQ.wav'},
    {'name': 'resources/audio/IF/401_IF_D_T1T3_WS.wav', 'path': 'resources/audio/IF/401_IF_D_T1T3_WS.wav'},
    {'name': 'resources/audio/IF/402_IF_D_T1T3_IS.wav', 'path': 'resources/audio/IF/402_IF_D_T1T3_IS.wav'},
    {'name': 'resources/audio/IF/403_IF_D_T1T3_MS.wav', 'path': 'resources/audio/IF/403_IF_D_T1T3_MS.wav'},
    {'name': 'resources/audio/IF/404_IF_D_T1T3_FS.wav', 'path': 'resources/audio/IF/404_IF_D_T1T3_FS.wav'},
    {'name': 'resources/audio/IF/405_IF_D_T1T3_WQ.wav', 'path': 'resources/audio/IF/405_IF_D_T1T3_WQ.wav'},
    {'name': 'resources/audio/IF/406_IF_D_T1T3_IQ.wav', 'path': 'resources/audio/IF/406_IF_D_T1T3_IQ.wav'},
    {'name': 'resources/audio/IF/407_IF_D_T1T3_MQ.wav', 'path': 'resources/audio/IF/407_IF_D_T1T3_MQ.wav'},
    {'name': 'resources/audio/IF/408_IF_D_T1T3_FQ.wav', 'path': 'resources/audio/IF/408_IF_D_T1T3_FQ.wav'},
    {'name': 'resources/audio/IF/409_IF_D_T1T4_WS.wav', 'path': 'resources/audio/IF/409_IF_D_T1T4_WS.wav'},
    {'name': 'resources/audio/IF/410_IF_D_T1T4_IS.wav', 'path': 'resources/audio/IF/410_IF_D_T1T4_IS.wav'},
    {'name': 'resources/audio/IF/411_IF_D_T1T4_MS.wav', 'path': 'resources/audio/IF/411_IF_D_T1T4_MS.wav'},
    {'name': 'resources/audio/IF/412_IF_D_T1T4_FS.wav', 'path': 'resources/audio/IF/412_IF_D_T1T4_FS.wav'},
    {'name': 'resources/audio/IF/413_IF_D_T1T4_WQ.wav', 'path': 'resources/audio/IF/413_IF_D_T1T4_WQ.wav'},
    {'name': 'resources/audio/IF/414_IF_D_T1T4_IQ.wav', 'path': 'resources/audio/IF/414_IF_D_T1T4_IQ.wav'},
    {'name': 'resources/audio/IF/415_IF_D_T1T4_MQ.wav', 'path': 'resources/audio/IF/415_IF_D_T1T4_MQ.wav'},
    {'name': 'resources/audio/IF/416_IF_D_T1T4_FQ.wav', 'path': 'resources/audio/IF/416_IF_D_T1T4_FQ.wav'},
    {'name': 'resources/audio/IF/417_IF_D_T2T1_WS.wav', 'path': 'resources/audio/IF/417_IF_D_T2T1_WS.wav'},
    {'name': 'resources/audio/IF/418_IF_D_T2T1_IS.wav', 'path': 'resources/audio/IF/418_IF_D_T2T1_IS.wav'},
    {'name': 'resources/audio/IF/419_IF_D_T2T1_MS.wav', 'path': 'resources/audio/IF/419_IF_D_T2T1_MS.wav'},
    {'name': 'resources/audio/IF/420_IF_D_T2T1_FS.wav', 'path': 'resources/audio/IF/420_IF_D_T2T1_FS.wav'},
    {'name': 'resources/audio/IF/421_IF_D_T2T1_WQ.wav', 'path': 'resources/audio/IF/421_IF_D_T2T1_WQ.wav'},
    {'name': 'resources/audio/IF/422_IF_D_T2T1_IQ.wav', 'path': 'resources/audio/IF/422_IF_D_T2T1_IQ.wav'},
    {'name': 'resources/audio/IF/423_IF_D_T2T1_MQ.wav', 'path': 'resources/audio/IF/423_IF_D_T2T1_MQ.wav'},
    {'name': 'resources/audio/IF/424_IF_D_T2T1_FQ.wav', 'path': 'resources/audio/IF/424_IF_D_T2T1_FQ.wav'},
    {'name': 'resources/audio/IF/425_IF_D_T2T2_WS.wav', 'path': 'resources/audio/IF/425_IF_D_T2T2_WS.wav'},
    {'name': 'resources/audio/IF/426_IF_D_T2T2_IS.wav', 'path': 'resources/audio/IF/426_IF_D_T2T2_IS.wav'},
    {'name': 'resources/audio/IF/427_IF_D_T2T2_MS.wav', 'path': 'resources/audio/IF/427_IF_D_T2T2_MS.wav'},
    {'name': 'resources/audio/IF/428_IF_D_T2T2_FS.wav', 'path': 'resources/audio/IF/428_IF_D_T2T2_FS.wav'},
    {'name': 'resources/audio/IF/429_IF_D_T2T2_WQ.wav', 'path': 'resources/audio/IF/429_IF_D_T2T2_WQ.wav'},
    {'name': 'resources/audio/IF/430_IF_D_T2T2_IQ.wav', 'path': 'resources/audio/IF/430_IF_D_T2T2_IQ.wav'},
    {'name': 'resources/audio/IF/431_IF_D_T2T2_MQ.wav', 'path': 'resources/audio/IF/431_IF_D_T2T2_MQ.wav'},
    {'name': 'resources/audio/IF/432_IF_D_T2T2_FQ.wav', 'path': 'resources/audio/IF/432_IF_D_T2T2_FQ.wav'},
    {'name': 'resources/audio/IF/433_IF_D_T2T3_WS.wav', 'path': 'resources/audio/IF/433_IF_D_T2T3_WS.wav'},
    {'name': 'resources/audio/IF/434_IF_D_T2T3_IS.wav', 'path': 'resources/audio/IF/434_IF_D_T2T3_IS.wav'},
    {'name': 'resources/audio/IF/435_IF_D_T2T3_MS.wav', 'path': 'resources/audio/IF/435_IF_D_T2T3_MS.wav'},
    {'name': 'resources/audio/IF/436_IF_D_T2T3_FS.wav', 'path': 'resources/audio/IF/436_IF_D_T2T3_FS.wav'},
    {'name': 'resources/audio/IF/437_IF_D_T2T3_WQ.wav', 'path': 'resources/audio/IF/437_IF_D_T2T3_WQ.wav'},
    {'name': 'resources/audio/IF/438_IF_D_T2T3_IQ.wav', 'path': 'resources/audio/IF/438_IF_D_T2T3_IQ.wav'},
    {'name': 'resources/audio/IF/439_IF_D_T2T3_MQ.wav', 'path': 'resources/audio/IF/439_IF_D_T2T3_MQ.wav'},
    {'name': 'resources/audio/IF/440_IF_D_T2T3_FQ.wav', 'path': 'resources/audio/IF/440_IF_D_T2T3_FQ.wav'},
    {'name': 'resources/audio/IF/441_IF_D_T2T4_WS.wav', 'path': 'resources/audio/IF/441_IF_D_T2T4_WS.wav'},
    {'name': 'resources/audio/IF/442_IF_D_T2T4_IS.wav', 'path': 'resources/audio/IF/442_IF_D_T2T4_IS.wav'},
    {'name': 'resources/audio/IF/443_IF_D_T2T4_MS.wav', 'path': 'resources/audio/IF/443_IF_D_T2T4_MS.wav'},
    {'name': 'resources/audio/IF/444_IF_D_T2T4_FS.wav', 'path': 'resources/audio/IF/444_IF_D_T2T4_FS.wav'},
    {'name': 'resources/audio/IF/445_IF_D_T2T4_WQ.wav', 'path': 'resources/audio/IF/445_IF_D_T2T4_WQ.wav'},
    {'name': 'resources/audio/IF/446_IF_D_T2T4_IQ.wav', 'path': 'resources/audio/IF/446_IF_D_T2T4_IQ.wav'},
    {'name': 'resources/audio/IF/447_IF_D_T2T4_MQ.wav', 'path': 'resources/audio/IF/447_IF_D_T2T4_MQ.wav'},
    {'name': 'resources/audio/IF/448_IF_D_T2T4_FQ.wav', 'path': 'resources/audio/IF/448_IF_D_T2T4_FQ.wav'},
    {'name': 'resources/audio/IF/449_IF_D_T3T1_WS.wav', 'path': 'resources/audio/IF/449_IF_D_T3T1_WS.wav'},
    {'name': 'resources/audio/IF/450_IF_D_T3T1_IS.wav', 'path': 'resources/audio/IF/450_IF_D_T3T1_IS.wav'},
    {'name': 'resources/audio/IF/451_IF_D_T3T1_MS.wav', 'path': 'resources/audio/IF/451_IF_D_T3T1_MS.wav'},
    {'name': 'resources/audio/IF/452_IF_D_T3T1_FS.wav', 'path': 'resources/audio/IF/452_IF_D_T3T1_FS.wav'},
    {'name': 'resources/audio/IF/453_IF_D_T3T1_WQ.wav', 'path': 'resources/audio/IF/453_IF_D_T3T1_WQ.wav'},
    {'name': 'resources/audio/IF/454_IF_D_T3T1_IQ.wav', 'path': 'resources/audio/IF/454_IF_D_T3T1_IQ.wav'},
    {'name': 'resources/audio/IF/455_IF_D_T3T1_MQ.wav', 'path': 'resources/audio/IF/455_IF_D_T3T1_MQ.wav'},
    {'name': 'resources/audio/IF/456_IF_D_T3T1_FQ.wav', 'path': 'resources/audio/IF/456_IF_D_T3T1_FQ.wav'},
    {'name': 'resources/audio/IF/457_IF_D_T3T2_WS.wav', 'path': 'resources/audio/IF/457_IF_D_T3T2_WS.wav'},
    {'name': 'resources/audio/IF/458_IF_D_T3T2_IS.wav', 'path': 'resources/audio/IF/458_IF_D_T3T2_IS.wav'},
    {'name': 'resources/audio/IF/459_IF_D_T3T2_MS.wav', 'path': 'resources/audio/IF/459_IF_D_T3T2_MS.wav'},
    {'name': 'resources/audio/IF/460_IF_D_T3T2_FS.wav', 'path': 'resources/audio/IF/460_IF_D_T3T2_FS.wav'},
    {'name': 'resources/audio/IF/461_IF_D_T3T2_WQ.wav', 'path': 'resources/audio/IF/461_IF_D_T3T2_WQ.wav'},
    {'name': 'resources/audio/IF/462_IF_D_T3T2_IQ.wav', 'path': 'resources/audio/IF/462_IF_D_T3T2_IQ.wav'},
    {'name': 'resources/audio/IF/463_IF_D_T3T2_MQ.wav', 'path': 'resources/audio/IF/463_IF_D_T3T2_MQ.wav'},
    {'name': 'resources/audio/IF/464_IF_D_T3T2_FQ.wav', 'path': 'resources/audio/IF/464_IF_D_T3T2_FQ.wav'},
    {'name': 'resources/audio/IF/465_IF_D_T3T3_WS.wav', 'path': 'resources/audio/IF/465_IF_D_T3T3_WS.wav'},
    {'name': 'resources/audio/IF/466_IF_D_T3T3_IS.wav', 'path': 'resources/audio/IF/466_IF_D_T3T3_IS.wav'},
    {'name': 'resources/audio/IF/467_IF_D_T3T3_MS.wav', 'path': 'resources/audio/IF/467_IF_D_T3T3_MS.wav'},
    {'name': 'resources/audio/IF/468_IF_D_T3T3_FS.wav', 'path': 'resources/audio/IF/468_IF_D_T3T3_FS.wav'},
    {'name': 'resources/audio/IF/469_IF_D_T3T3_WQ.wav', 'path': 'resources/audio/IF/469_IF_D_T3T3_WQ.wav'},
    {'name': 'resources/audio/IF/470_IF_D_T3T3_IQ.wav', 'path': 'resources/audio/IF/470_IF_D_T3T3_IQ.wav'},
    {'name': 'resources/audio/IF/471_IF_D_T3T3_MQ.wav', 'path': 'resources/audio/IF/471_IF_D_T3T3_MQ.wav'},
    {'name': 'resources/audio/IF/472_IF_D_T3T3_FQ.wav', 'path': 'resources/audio/IF/472_IF_D_T3T3_FQ.wav'},
    {'name': 'resources/audio/IF/473_IF_D_T3T4_WS.wav', 'path': 'resources/audio/IF/473_IF_D_T3T4_WS.wav'},
    {'name': 'resources/audio/IF/474_IF_D_T3T4_IS.wav', 'path': 'resources/audio/IF/474_IF_D_T3T4_IS.wav'},
    {'name': 'resources/audio/IF/475_IF_D_T3T4_MS.wav', 'path': 'resources/audio/IF/475_IF_D_T3T4_MS.wav'},
    {'name': 'resources/audio/IF/476_IF_D_T3T4_FS.wav', 'path': 'resources/audio/IF/476_IF_D_T3T4_FS.wav'},
    {'name': 'resources/audio/IF/477_IF_D_T3T4_WQ.wav', 'path': 'resources/audio/IF/477_IF_D_T3T4_WQ.wav'},
    {'name': 'resources/audio/IF/478_IF_D_T3T4_IQ.wav', 'path': 'resources/audio/IF/478_IF_D_T3T4_IQ.wav'},
    {'name': 'resources/audio/IF/479_IF_D_T3T4_MQ.wav', 'path': 'resources/audio/IF/479_IF_D_T3T4_MQ.wav'},
    {'name': 'resources/audio/IF/480_IF_D_T3T4_FQ.wav', 'path': 'resources/audio/IF/480_IF_D_T3T4_FQ.wav'},
    {'name': 'resources/audio/IF/481_IF_D_T4T1_WS.wav', 'path': 'resources/audio/IF/481_IF_D_T4T1_WS.wav'},
    {'name': 'resources/audio/IF/482_IF_D_T4T1_IS.wav', 'path': 'resources/audio/IF/482_IF_D_T4T1_IS.wav'},
    {'name': 'resources/audio/IF/483_IF_D_T4T1_MS.wav', 'path': 'resources/audio/IF/483_IF_D_T4T1_MS.wav'},
    {'name': 'resources/audio/IF/484_IF_D_T4T1_FS.wav', 'path': 'resources/audio/IF/484_IF_D_T4T1_FS.wav'},
    {'name': 'resources/audio/IF/485_IF_D_T4T1_WQ.wav', 'path': 'resources/audio/IF/485_IF_D_T4T1_WQ.wav'},
    {'name': 'resources/audio/IF/486_IF_D_T4T1_IQ.wav', 'path': 'resources/audio/IF/486_IF_D_T4T1_IQ.wav'},
    {'name': 'resources/audio/IF/487_IF_D_T4T1_MQ.wav', 'path': 'resources/audio/IF/487_IF_D_T4T1_MQ.wav'},
    {'name': 'resources/audio/IF/488_IF_D_T4T1_FQ.wav', 'path': 'resources/audio/IF/488_IF_D_T4T1_FQ.wav'},
    {'name': 'resources/audio/IF/489_IF_D_T4T2_WS.wav', 'path': 'resources/audio/IF/489_IF_D_T4T2_WS.wav'},
    {'name': 'resources/audio/IF/490_IF_D_T4T2_IS.wav', 'path': 'resources/audio/IF/490_IF_D_T4T2_IS.wav'},
    {'name': 'resources/audio/IF/491_IF_D_T4T2_MS.wav', 'path': 'resources/audio/IF/491_IF_D_T4T2_MS.wav'},
    {'name': 'resources/audio/IF/492_IF_D_T4T2_FS.wav', 'path': 'resources/audio/IF/492_IF_D_T4T2_FS.wav'},
    {'name': 'resources/audio/IF/493_IF_D_T4T2_WQ.wav', 'path': 'resources/audio/IF/493_IF_D_T4T2_WQ.wav'},
    {'name': 'resources/audio/IF/494_IF_D_T4T2_IQ.wav', 'path': 'resources/audio/IF/494_IF_D_T4T2_IQ.wav'},
    {'name': 'resources/audio/IF/495_IF_D_T4T2_MQ.wav', 'path': 'resources/audio/IF/495_IF_D_T4T2_MQ.wav'},
    {'name': 'resources/audio/IF/496_IF_D_T4T2_FQ.wav', 'path': 'resources/audio/IF/496_IF_D_T4T2_FQ.wav'},
    {'name': 'resources/audio/IF/497_IF_D_T4T3_WS.wav', 'path': 'resources/audio/IF/497_IF_D_T4T3_WS.wav'},
    {'name': 'resources/audio/IF/498_IF_D_T4T3_IS.wav', 'path': 'resources/audio/IF/498_IF_D_T4T3_IS.wav'},
    {'name': 'resources/audio/IF/499_IF_D_T4T3_MS.wav', 'path': 'resources/audio/IF/499_IF_D_T4T3_MS.wav'},
    {'name': 'resources/audio/IF/500_IF_D_T4T3_FS.wav', 'path': 'resources/audio/IF/500_IF_D_T4T3_FS.wav'},
    {'name': 'resources/audio/IF/501_IF_D_T4T3_WQ.wav', 'path': 'resources/audio/IF/501_IF_D_T4T3_WQ.wav'},
    {'name': 'resources/audio/IF/502_IF_D_T4T3_IQ.wav', 'path': 'resources/audio/IF/502_IF_D_T4T3_IQ.wav'},
    {'name': 'resources/audio/IF/503_IF_D_T4T3_MQ.wav', 'path': 'resources/audio/IF/503_IF_D_T4T3_MQ.wav'},
    {'name': 'resources/audio/IF/504_IF_D_T4T3_FQ.wav', 'path': 'resources/audio/IF/504_IF_D_T4T3_FQ.wav'},
    {'name': 'resources/audio/IF/505_IF_D_T4T4_WS.wav', 'path': 'resources/audio/IF/505_IF_D_T4T4_WS.wav'},
    {'name': 'resources/audio/IF/506_IF_D_T4T4_IS.wav', 'path': 'resources/audio/IF/506_IF_D_T4T4_IS.wav'},
    {'name': 'resources/audio/IF/507_IF_D_T4T4_MS.wav', 'path': 'resources/audio/IF/507_IF_D_T4T4_MS.wav'},
    {'name': 'resources/audio/IF/508_IF_D_T4T4_FS.wav', 'path': 'resources/audio/IF/508_IF_D_T4T4_FS.wav'},
    {'name': 'resources/audio/IF/509_IF_D_T4T4_WQ.wav', 'path': 'resources/audio/IF/509_IF_D_T4T4_WQ.wav'},
    {'name': 'resources/audio/IF/510_IF_D_T4T4_IQ.wav', 'path': 'resources/audio/IF/510_IF_D_T4T4_IQ.wav'},
    {'name': 'resources/audio/IF/511_IF_D_T4T4_MQ.wav', 'path': 'resources/audio/IF/511_IF_D_T4T4_MQ.wav'},
    {'name': 'resources/audio/IF/512_IF_D_T4T4_FQ.wav', 'path': 'resources/audio/IF/512_IF_D_T4T4_FQ.wav'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2026.2.4';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + ((((("data/" + expInfo["participant"]) + "_") + expName) + "_") + expInfo["date"]));
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var introClock;
var img_instr;
var key_intro;
var pid;
var forced;
var myVer;
var mySys;
var respImg;
var instructionImg;
var pracDone;
var nrep;
var fbText;
var breakText;
var beep_pClock;
var snd_beep_p;
var prac_trialClock;
var snd_prac;
var fix_prac;
var marks_prac;
var key_prac;
var pracendClock;
var img_pracend;
var key_pracend;
var exp_introClock;
var img_expintro;
var key_expintro;
var beep_eClock;
var snd_beep_e;
var exp_trialClock;
var snd_exp;
var fix_exp;
var marks_exp;
var key_iden;
var itiClock;
var break_screenClock;
var img_break;
var txt_part;
var key_break;
var end_screenClock;
var img_end;
var key_end;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "intro"
  introClock = new util.Clock();
  img_instr = new visual.ImageStim({
    win : psychoJS.window,
    name : 'img_instr', units : 'height', 
    image : instructionImg, mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.777778, 1.0],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  key_intro = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Run 'Begin Experiment' code from code_setup
  pid = String(expInfo['participant']).replace(/[^0-9]/g, '');
   forced = String(expInfo['listNo'] || '').trim();
  if (['1','2','3','4'].indexOf(forced) >= 0) {
      myVer = Number(forced);
  } else if (pid) {
      myVer = Math.floor((((Number(pid) - 1) % 8) / 2)) + 1;
  } else {
      myVer = 1;
  }
  mySys = (pid && Number(pid) % 2 === 0) ? 'B' : 'A';
  respImg = (mySys === 'A') ? 'resources/3_SQ.png' : 'resources/4_QS.png';
  instructionImg = (mySys === 'A') ? 'resources/1_SQ.png' : 'resources/2_QS.png';
  pracDone = 0;
  nrep = [0, 0, 0, 0, 0, 0, 0, 0];
  nrep[myVer - 1] = 1;
  fbText = '';
  breakText = '';
  // Initialize components for Routine "beep_p"
  beep_pClock = new util.Clock();
  snd_beep_p = new sound.Sound({
      win: psychoJS.window,
      value: 'resources/Beep.wav',
      secs: 0.1,
      });
  snd_beep_p.setVolume(1.0);
  snd_beep_p.isPlaying = false;
  snd_beep_p.isFinished = false;
  // Initialize components for Routine "prac_trial"
  prac_trialClock = new util.Clock();
  snd_prac = new sound.Sound({
      win: psychoJS.window,
      value: 'A',
      secs: (- 1),
      });
  snd_prac.setVolume(1.0);
  snd_prac.isPlaying = false;
  snd_prac.isFinished = false;
  fix_prac = new visual.TextStim({
    win: psychoJS.window,
    name: 'fix_prac',
    text: '+',
    font: 'Microsoft YaHei',
    units: 'height', 
    pos: [0, 0], draggable: false, height: 0.06,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1.0,
    depth: -1.0 
  });
  
  marks_prac = new visual.ImageStim({
    win : psychoJS.window,
    name : 'marks_prac', units : 'height', 
    image : respImg, mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.777778, 1.0],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  key_prac = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "pracend"
  pracendClock = new util.Clock();
  img_pracend = new visual.ImageStim({
    win : psychoJS.window,
    name : 'img_pracend', units : 'height', 
    image : 'resources/5_Pra_end.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.777778, 1.0],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  key_pracend = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "exp_intro"
  exp_introClock = new util.Clock();
  img_expintro = new visual.ImageStim({
    win : psychoJS.window,
    name : 'img_expintro', units : 'height', 
    image : 'resources/6_Exp.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.777778, 1.0],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  key_expintro = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "beep_e"
  beep_eClock = new util.Clock();
  snd_beep_e = new sound.Sound({
      win: psychoJS.window,
      value: 'resources/Beep.wav',
      secs: 0.1,
      });
  snd_beep_e.setVolume(1.0);
  snd_beep_e.isPlaying = false;
  snd_beep_e.isFinished = false;
  // Initialize components for Routine "exp_trial"
  exp_trialClock = new util.Clock();
  snd_exp = new sound.Sound({
      win: psychoJS.window,
      value: 'A',
      secs: (- 1),
      });
  snd_exp.setVolume(1.0);
  snd_exp.isPlaying = false;
  snd_exp.isFinished = false;
  fix_exp = new visual.TextStim({
    win: psychoJS.window,
    name: 'fix_exp',
    text: '+',
    font: 'Microsoft YaHei',
    units: 'height', 
    pos: [0, 0], draggable: false, height: 0.06,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1.0,
    depth: -1.0 
  });
  
  marks_exp = new visual.ImageStim({
    win : psychoJS.window,
    name : 'marks_exp', units : 'height', 
    image : respImg, mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.777778, 1.0],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  key_iden = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "iti"
  itiClock = new util.Clock();
  // Initialize components for Routine "break_screen"
  break_screenClock = new util.Clock();
  img_break = new visual.ImageStim({
    win : psychoJS.window,
    name : 'img_break', units : 'height', 
    image : 'resources/7_break.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.777778, 1.0],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  txt_part = new visual.TextStim({
    win: psychoJS.window,
    name: 'txt_part',
    text: breakText,
    font: 'Microsoft YaHei',
    units: 'height', 
    pos: [0, 0], draggable: false, height: 0.032,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1.0,
    depth: -2.0 
  });
  
  key_break = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "end_screen"
  end_screenClock = new util.Clock();
  img_end = new visual.ImageStim({
    win : psychoJS.window,
    name : 'img_end', units : 'height', 
    image : 'resources/8_end.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [1.777778, 1.0],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  key_end = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var routineForceEnded;
var introMaxDurationReached;
var _key_intro_allKeys;
var introMaxDuration;
var introComponents;
function introRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'intro' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    introClock.reset();
    routineTimer.reset();
    introMaxDurationReached = false;
    // update component parameters for each repeat
    key_intro.keys = undefined;
    key_intro.rt = undefined;
    _key_intro_allKeys = [];
    psychoJS.experiment.addData('intro.started', globalClock.getTime());
    introMaxDuration = null
    // keep track of which components have finished
    introComponents = [];
    introComponents.push(img_instr);
    introComponents.push(key_intro);
    
    for (const thisComponent of introComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


var frameRemains;
function introRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'intro' ---
    // get current time
    t = introClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *img_instr* updates
    if (t >= 0 && img_instr.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      img_instr.tStart = t;  // (not accounting for frame time here)
      img_instr.frameNStart = frameN;  // exact frame index
      
      img_instr.setAutoDraw(true);
    }
    
    
    // if img_instr is active this frame...
    if (img_instr.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0 + 10.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (img_instr.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      img_instr.tStop = t;  // not accounting for scr refresh
      img_instr.frameNStop = frameN;  // exact frame index
      // update status
      img_instr.status = PsychoJS.Status.FINISHED;
      img_instr.setAutoDraw(false);
    }
    
    
    // *key_intro* updates
    if (t >= 0.0 && key_intro.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_intro.tStart = t;  // (not accounting for frame time here)
      key_intro.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_intro.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_intro.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_intro.clearEvents(); });
    }
    
    // if key_intro is active this frame...
    if (key_intro.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_intro.getKeys({
        keyList: typeof ['return','space','num_enter'] === 'string' ? [['return','space','num_enter']] : ['return','space','num_enter'], 
        waitRelease: false
      });
      _key_intro_allKeys = _key_intro_allKeys.concat(theseKeys);
      if (_key_intro_allKeys.length > 0) {
        key_intro.keys = _key_intro_allKeys[0].name;  // just the first key pressed
        key_intro.rt = _key_intro_allKeys[0].rt;
        key_intro.duration = _key_intro_allKeys[0].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of introComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function introRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'intro' ---
    for (const thisComponent of introComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('intro.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_intro.corr, level);
    }
    psychoJS.experiment.addData('key_intro.keys', key_intro.keys);
    if (typeof key_intro.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_intro.rt', key_intro.rt);
        psychoJS.experiment.addData('key_intro.duration', key_intro.duration);
        routineTimer.reset();
        }
    
    key_intro.stop();
    // the Routine "intro" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var pracLoop;
function pracLoopLoopBegin(pracLoopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    pracLoop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 3, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'resources/practice_trials.csv',
      seed: undefined, name: 'pracLoop'
    });
    psychoJS.experiment.addLoop(pracLoop); // add the loop to the experiment
    currentLoop = pracLoop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisPracLoop of pracLoop) {
      snapshot = pracLoop.getSnapshot();
      pracLoopLoopScheduler.add(importConditions(snapshot));
      pracLoopLoopScheduler.add(beep_pRoutineBegin(snapshot));
      pracLoopLoopScheduler.add(beep_pRoutineEachFrame());
      pracLoopLoopScheduler.add(beep_pRoutineEnd(snapshot));
      pracLoopLoopScheduler.add(prac_trialRoutineBegin(snapshot));
      pracLoopLoopScheduler.add(prac_trialRoutineEachFrame());
      pracLoopLoopScheduler.add(prac_trialRoutineEnd(snapshot));
      pracLoopLoopScheduler.add(pracendRoutineBegin(snapshot));
      pracLoopLoopScheduler.add(pracendRoutineEachFrame());
      pracLoopLoopScheduler.add(pracendRoutineEnd(snapshot));
      pracLoopLoopScheduler.add(pracLoopLoopEndIteration(pracLoopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function pracLoopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(pracLoop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function pracLoopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var expLoop1;
function expLoop1LoopBegin(expLoop1LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    expLoop1 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: nrep[0], method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'resources/list1.csv',
      seed: undefined, name: 'expLoop1'
    });
    psychoJS.experiment.addLoop(expLoop1); // add the loop to the experiment
    currentLoop = expLoop1;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisExpLoop1 of expLoop1) {
      snapshot = expLoop1.getSnapshot();
      expLoop1LoopScheduler.add(importConditions(snapshot));
      expLoop1LoopScheduler.add(beep_eRoutineBegin(snapshot));
      expLoop1LoopScheduler.add(beep_eRoutineEachFrame());
      expLoop1LoopScheduler.add(beep_eRoutineEnd(snapshot));
      expLoop1LoopScheduler.add(exp_trialRoutineBegin(snapshot));
      expLoop1LoopScheduler.add(exp_trialRoutineEachFrame());
      expLoop1LoopScheduler.add(exp_trialRoutineEnd(snapshot));
      expLoop1LoopScheduler.add(itiRoutineBegin(snapshot));
      expLoop1LoopScheduler.add(itiRoutineEachFrame());
      expLoop1LoopScheduler.add(itiRoutineEnd(snapshot));
      expLoop1LoopScheduler.add(break_screenRoutineBegin(snapshot));
      expLoop1LoopScheduler.add(break_screenRoutineEachFrame());
      expLoop1LoopScheduler.add(break_screenRoutineEnd(snapshot));
      expLoop1LoopScheduler.add(expLoop1LoopEndIteration(expLoop1LoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function expLoop1LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(expLoop1);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function expLoop1LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var expLoop2;
function expLoop2LoopBegin(expLoop2LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    expLoop2 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: nrep[1], method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'resources/list2.csv',
      seed: undefined, name: 'expLoop2'
    });
    psychoJS.experiment.addLoop(expLoop2); // add the loop to the experiment
    currentLoop = expLoop2;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisExpLoop2 of expLoop2) {
      snapshot = expLoop2.getSnapshot();
      expLoop2LoopScheduler.add(importConditions(snapshot));
      expLoop2LoopScheduler.add(beep_eRoutineBegin(snapshot));
      expLoop2LoopScheduler.add(beep_eRoutineEachFrame());
      expLoop2LoopScheduler.add(beep_eRoutineEnd(snapshot));
      expLoop2LoopScheduler.add(exp_trialRoutineBegin(snapshot));
      expLoop2LoopScheduler.add(exp_trialRoutineEachFrame());
      expLoop2LoopScheduler.add(exp_trialRoutineEnd(snapshot));
      expLoop2LoopScheduler.add(itiRoutineBegin(snapshot));
      expLoop2LoopScheduler.add(itiRoutineEachFrame());
      expLoop2LoopScheduler.add(itiRoutineEnd(snapshot));
      expLoop2LoopScheduler.add(break_screenRoutineBegin(snapshot));
      expLoop2LoopScheduler.add(break_screenRoutineEachFrame());
      expLoop2LoopScheduler.add(break_screenRoutineEnd(snapshot));
      expLoop2LoopScheduler.add(expLoop2LoopEndIteration(expLoop2LoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function expLoop2LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(expLoop2);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function expLoop2LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var expLoop3;
function expLoop3LoopBegin(expLoop3LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    expLoop3 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: nrep[2], method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'resources/list3.csv',
      seed: undefined, name: 'expLoop3'
    });
    psychoJS.experiment.addLoop(expLoop3); // add the loop to the experiment
    currentLoop = expLoop3;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisExpLoop3 of expLoop3) {
      snapshot = expLoop3.getSnapshot();
      expLoop3LoopScheduler.add(importConditions(snapshot));
      expLoop3LoopScheduler.add(beep_eRoutineBegin(snapshot));
      expLoop3LoopScheduler.add(beep_eRoutineEachFrame());
      expLoop3LoopScheduler.add(beep_eRoutineEnd(snapshot));
      expLoop3LoopScheduler.add(exp_trialRoutineBegin(snapshot));
      expLoop3LoopScheduler.add(exp_trialRoutineEachFrame());
      expLoop3LoopScheduler.add(exp_trialRoutineEnd(snapshot));
      expLoop3LoopScheduler.add(itiRoutineBegin(snapshot));
      expLoop3LoopScheduler.add(itiRoutineEachFrame());
      expLoop3LoopScheduler.add(itiRoutineEnd(snapshot));
      expLoop3LoopScheduler.add(break_screenRoutineBegin(snapshot));
      expLoop3LoopScheduler.add(break_screenRoutineEachFrame());
      expLoop3LoopScheduler.add(break_screenRoutineEnd(snapshot));
      expLoop3LoopScheduler.add(expLoop3LoopEndIteration(expLoop3LoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function expLoop3LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(expLoop3);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function expLoop3LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var expLoop4;
function expLoop4LoopBegin(expLoop4LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    expLoop4 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: nrep[3], method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'resources/list4.csv',
      seed: undefined, name: 'expLoop4'
    });
    psychoJS.experiment.addLoop(expLoop4); // add the loop to the experiment
    currentLoop = expLoop4;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisExpLoop4 of expLoop4) {
      snapshot = expLoop4.getSnapshot();
      expLoop4LoopScheduler.add(importConditions(snapshot));
      expLoop4LoopScheduler.add(beep_eRoutineBegin(snapshot));
      expLoop4LoopScheduler.add(beep_eRoutineEachFrame());
      expLoop4LoopScheduler.add(beep_eRoutineEnd(snapshot));
      expLoop4LoopScheduler.add(exp_trialRoutineBegin(snapshot));
      expLoop4LoopScheduler.add(exp_trialRoutineEachFrame());
      expLoop4LoopScheduler.add(exp_trialRoutineEnd(snapshot));
      expLoop4LoopScheduler.add(itiRoutineBegin(snapshot));
      expLoop4LoopScheduler.add(itiRoutineEachFrame());
      expLoop4LoopScheduler.add(itiRoutineEnd(snapshot));
      expLoop4LoopScheduler.add(break_screenRoutineBegin(snapshot));
      expLoop4LoopScheduler.add(break_screenRoutineEachFrame());
      expLoop4LoopScheduler.add(break_screenRoutineEnd(snapshot));
      expLoop4LoopScheduler.add(expLoop4LoopEndIteration(expLoop4LoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function expLoop4LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(expLoop4);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function expLoop4LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var beep_pMaxDurationReached;
var maxDurationReached;
var beep_pMaxDuration;
var beep_pComponents;
function beep_pRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'beep_p' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    beep_pClock.reset(routineTimer.getTime());
    routineTimer.add(0.100000);
    beep_pMaxDurationReached = false;
    // update component parameters for each repeat
    snd_beep_p.isFinished = false;
    snd_beep_p.secs=0.1;
    snd_beep_p.setVolume(1.0);
    psychoJS.experiment.addData('beep_p.started', globalClock.getTime());
    // skip this Routine if its 'Skip if' condition is True
    continueRoutine = continueRoutine && !(pracDone);
    maxDurationReached = false
    beep_pMaxDuration = 0.1
    // keep track of which components have finished
    beep_pComponents = [];
    beep_pComponents.push(snd_beep_p);
    
    for (const thisComponent of beep_pComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function beep_pRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'beep_p' ---
    // get current time
    t = beep_pClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // is it time to end the Routine? (based on local clock)
    if (t > beep_pMaxDuration) {
        beep_pMaxDurationReached = true
        continueRoutine = false
    }
    if (snd_beep_p.status === STARTED) {
        snd_beep_p.isPlaying = true;
        if (t >= (snd_beep_p.getDuration() + snd_beep_p.tStart)) {
            snd_beep_p.isFinished = true;
        }
    }
    // start/stop snd_beep_p
    if (t >= 0.0 && snd_beep_p.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      snd_beep_p.tStart = t;  // (not accounting for frame time here)
      snd_beep_p.frameNStart = frameN;  // exact frame index
      
      psychoJS.window.callOnFlip(function(){ snd_beep_p.play(); });  // screen flip
      snd_beep_p.status = PsychoJS.Status.STARTED;
    }
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (snd_beep_p.status === PsychoJS.Status.STARTED && t >= frameRemains || snd_beep_p.isFinished) {
      // keep track of stop time/frame for later
      snd_beep_p.tStop = t;  // not accounting for scr refresh
      snd_beep_p.frameNStop = frameN;  // exact frame index
      // update status
      snd_beep_p.status = PsychoJS.Status.FINISHED;
      // stop playback
      snd_beep_p.stop();
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of beep_pComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function beep_pRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'beep_p' ---
    for (const thisComponent of beep_pComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('beep_p.stopped', globalClock.getTime());
    snd_beep_p.stop();  // ensure sound has stopped at end of Routine
    if (routineForceEnded) {
        routineTimer.reset();} else if (beep_pMaxDurationReached) {
        beep_pClock.add(beep_pMaxDuration);
    } else {
        beep_pClock.add(0.100000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var prac_trialMaxDurationReached;
var _key_prac_allKeys;
var prac_trialMaxDuration;
var prac_trialComponents;
function prac_trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'prac_trial' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    prac_trialClock.reset();
    routineTimer.reset();
    prac_trialMaxDurationReached = false;
    // update component parameters for each repeat
    snd_prac.isFinished = false;
    snd_prac.setValue(audioPath);
    snd_prac.secs=(StiDuration / 1000.0);
    snd_prac.setVolume(1.0);
    key_prac.keys = undefined;
    key_prac.rt = undefined;
    _key_prac_allKeys = [];
    psychoJS.experiment.addData('prac_trial.started', globalClock.getTime());
    // skip this Routine if its 'Skip if' condition is True
    continueRoutine = continueRoutine && !(pracDone);
    maxDurationReached = false
    prac_trialMaxDuration = null
    // keep track of which components have finished
    prac_trialComponents = [];
    prac_trialComponents.push(snd_prac);
    prac_trialComponents.push(fix_prac);
    prac_trialComponents.push(marks_prac);
    prac_trialComponents.push(key_prac);
    
    for (const thisComponent of prac_trialComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function prac_trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'prac_trial' ---
    // get current time
    t = prac_trialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    if (snd_prac.status === STARTED) {
        snd_prac.isPlaying = true;
        if (t >= (snd_prac.getDuration() + snd_prac.tStart)) {
            snd_prac.isFinished = true;
        }
    }
    // start/stop snd_prac
    if (t >= 0.0 && snd_prac.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      snd_prac.tStart = t;  // (not accounting for frame time here)
      snd_prac.frameNStart = frameN;  // exact frame index
      
      psychoJS.window.callOnFlip(function(){ snd_prac.play(); });  // screen flip
      snd_prac.status = PsychoJS.Status.STARTED;
    }
    frameRemains = 0.0 + (StiDuration / 1000.0) - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (snd_prac.status === PsychoJS.Status.STARTED && t >= frameRemains || snd_prac.isFinished) {
      // keep track of stop time/frame for later
      snd_prac.tStop = t;  // not accounting for scr refresh
      snd_prac.frameNStop = frameN;  // exact frame index
      // update status
      snd_prac.status = PsychoJS.Status.FINISHED;
      // stop playback
      snd_prac.stop();
    }
    
    // *fix_prac* updates
    if (t >= ((StiDuration / 1000.0) + 1.0) && fix_prac.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      fix_prac.tStart = t;  // (not accounting for frame time here)
      fix_prac.frameNStart = frameN;  // exact frame index
      
      fix_prac.setAutoDraw(true);
    }
    
    
    // if fix_prac is active this frame...
    if (fix_prac.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = ((StiDuration / 1000.0) + 1.0) + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (fix_prac.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      fix_prac.tStop = t;  // not accounting for scr refresh
      fix_prac.frameNStop = frameN;  // exact frame index
      // update status
      fix_prac.status = PsychoJS.Status.FINISHED;
      fix_prac.setAutoDraw(false);
    }
    
    
    // *marks_prac* updates
    if (t >= ((StiDuration / 1000.0) + 1.5) && marks_prac.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      marks_prac.tStart = t;  // (not accounting for frame time here)
      marks_prac.frameNStart = frameN;  // exact frame index
      
      marks_prac.setAutoDraw(true);
    }
    
    
    // if marks_prac is active this frame...
    if (marks_prac.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = ((StiDuration / 1000.0) + 1.5) + 2.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (marks_prac.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      marks_prac.tStop = t;  // not accounting for scr refresh
      marks_prac.frameNStop = frameN;  // exact frame index
      // update status
      marks_prac.status = PsychoJS.Status.FINISHED;
      marks_prac.setAutoDraw(false);
    }
    
    
    // *key_prac* updates
    if (t >= ((StiDuration / 1000.0) + 1.5) && key_prac.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_prac.tStart = t;  // (not accounting for frame time here)
      key_prac.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_prac.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_prac.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_prac.clearEvents(); });
    }
    frameRemains = ((StiDuration / 1000.0) + 1.5) + 2.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (key_prac.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      key_prac.tStop = t;  // not accounting for scr refresh
      key_prac.frameNStop = frameN;  // exact frame index
      // update status
      key_prac.status = PsychoJS.Status.FINISHED;
      frameRemains = ((StiDuration / 1000.0) + 1.5) + 2.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (key_prac.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        key_prac.tStop = t;  // not accounting for scr refresh
        key_prac.frameNStop = frameN;  // exact frame index
        // update status
        key_prac.status = PsychoJS.Status.FINISHED;
        key_prac.status = PsychoJS.Status.FINISHED;
          }
        
      }
      
      // if key_prac is active this frame...
      if (key_prac.status === PsychoJS.Status.STARTED) {
        let theseKeys = key_prac.getKeys({
          keyList: typeof ['1','2','num_1','num_2'] === 'string' ? [['1','2','num_1','num_2']] : ['1','2','num_1','num_2'], 
          waitRelease: false
        });
        _key_prac_allKeys = _key_prac_allKeys.concat(theseKeys);
        if (_key_prac_allKeys.length > 0) {
          key_prac.keys = _key_prac_allKeys[0].name;  // just the first key pressed
          key_prac.rt = _key_prac_allKeys[0].rt;
          key_prac.duration = _key_prac_allKeys[0].duration;
          // a response ends the routine
          continueRoutine = false;
        }
      }
      
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      for (const thisComponent of prac_trialComponents)
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
          break;
        }
      
      // refresh the screen if continuing
      if (continueRoutine) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  
var k;
var MAP;
var resp;
var ansKey;
var acc;
function prac_trialRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'prac_trial' ---
      for (const thisComponent of prac_trialComponents) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      }
      psychoJS.experiment.addData('prac_trial.stopped', globalClock.getTime());
      snd_prac.stop();  // ensure sound has stopped at end of Routine
      // update the trial handler
      if (currentLoop instanceof MultiStairHandler) {
        currentLoop.addResponse(key_prac.corr, level);
      }
      psychoJS.experiment.addData('key_prac.keys', key_prac.keys);
      if (typeof key_prac.keys !== 'undefined') {  // we had a response
          psychoJS.experiment.addData('key_prac.rt', key_prac.rt);
          psychoJS.experiment.addData('key_prac.duration', key_prac.duration);
          routineTimer.reset();
          }
      
      key_prac.stop();
      // Run 'End Routine' code from code_prac_resp
      k = (key_prac.keys && key_prac.keys.length) ? String(key_prac.keys[0]) : '';
      MAP = {'num_1': '1', 'num_2': '2'};
      resp = (MAP[k] !== undefined) ? MAP[k] : k;
      ansKey = (mySys === 'A') ? Number(AnsA) : Number(AnsB);
      acc = (resp === String(ansKey)) ? 1 : 0;
      psychoJS.experiment.addData('resp', resp);
      psychoJS.experiment.addData('respKey', k);
      psychoJS.experiment.addData('ansKey', ansKey);
      psychoJS.experiment.addData('acc', acc);
      psychoJS.experiment.addData('Sys', mySys);
      psychoJS.experiment.addData('Ver', myVer);
      psychoJS.experiment.addData('phase', 'practice');
      psychoJS.experiment.addData('rt', ((key_prac.keys && key_prac.keys.length) ? key_prac.rt : ''));
      // the Routine "prac_trial" was not non-slip safe, so reset the non-slip timer
      routineTimer.reset();
      
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  
var pracendMaxDurationReached;
var _key_pracend_allKeys;
var pracendMaxDuration;
var pracendComponents;
function pracendRoutineBegin(snapshot) {
    return async function () {
      TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
      
      //--- Prepare to start Routine 'pracend' ---
      t = 0;
      frameN = -1;
      continueRoutine = true; // until we're told otherwise
      // keep track of whether this Routine was forcibly ended
      routineForceEnded = false;
      pracendClock.reset();
      routineTimer.reset();
      pracendMaxDurationReached = false;
      // update component parameters for each repeat
      key_pracend.keys = undefined;
      key_pracend.rt = undefined;
      _key_pracend_allKeys = [];
      psychoJS.experiment.addData('pracend.started', globalClock.getTime());
      // skip this Routine if its 'Skip if' condition is True
      continueRoutine = continueRoutine && !(pracDone);
      maxDurationReached = false
      pracendMaxDuration = null
      // keep track of which components have finished
      pracendComponents = [];
      pracendComponents.push(img_pracend);
      pracendComponents.push(key_pracend);
      
      for (const thisComponent of pracendComponents)
        if ('status' in thisComponent)
          thisComponent.status = PsychoJS.Status.NOT_STARTED;
      return Scheduler.Event.NEXT;
    }
  }
  
  
function pracendRoutineEachFrame() {
    return async function () {
      //--- Loop for each frame of Routine 'pracend' ---
      // get current time
      t = pracendClock.getTime();
      frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
      // update/draw components on each frame
      
      // *img_pracend* updates
      if (t >= 0 && img_pracend.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        img_pracend.tStart = t;  // (not accounting for frame time here)
        img_pracend.frameNStart = frameN;  // exact frame index
        
        img_pracend.setAutoDraw(true);
      }
      
      
      // if img_pracend is active this frame...
      if (img_pracend.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = 0 + 10.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (img_pracend.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        img_pracend.tStop = t;  // not accounting for scr refresh
        img_pracend.frameNStop = frameN;  // exact frame index
        // update status
        img_pracend.status = PsychoJS.Status.FINISHED;
        img_pracend.setAutoDraw(false);
      }
      
      
      // *key_pracend* updates
      if (t >= 0.0 && key_pracend.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        key_pracend.tStart = t;  // (not accounting for frame time here)
        key_pracend.frameNStart = frameN;  // exact frame index
        
        // keyboard checking is just starting
        psychoJS.window.callOnFlip(function() { key_pracend.clock.reset(); });  // t=0 on next screen flip
        psychoJS.window.callOnFlip(function() { key_pracend.start(); }); // start on screen flip
        psychoJS.window.callOnFlip(function() { key_pracend.clearEvents(); });
      }
      
      // if key_pracend is active this frame...
      if (key_pracend.status === PsychoJS.Status.STARTED) {
        let theseKeys = key_pracend.getKeys({
          keyList: typeof ['1','2','num_1','num_2'] === 'string' ? [['1','2','num_1','num_2']] : ['1','2','num_1','num_2'], 
          waitRelease: false
        });
        _key_pracend_allKeys = _key_pracend_allKeys.concat(theseKeys);
        if (_key_pracend_allKeys.length > 0) {
          key_pracend.keys = _key_pracend_allKeys[0].name;  // just the first key pressed
          key_pracend.rt = _key_pracend_allKeys[0].rt;
          key_pracend.duration = _key_pracend_allKeys[0].duration;
          // a response ends the routine
          continueRoutine = false;
        }
      }
      
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      for (const thisComponent of pracendComponents)
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
          break;
        }
      
      // refresh the screen if continuing
      if (continueRoutine) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  
function pracendRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'pracend' ---
      for (const thisComponent of pracendComponents) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      }
      psychoJS.experiment.addData('pracend.stopped', globalClock.getTime());
      // update the trial handler
      if (currentLoop instanceof MultiStairHandler) {
        currentLoop.addResponse(key_pracend.corr, level);
      }
      psychoJS.experiment.addData('key_pracend.keys', key_pracend.keys);
      if (typeof key_pracend.keys !== 'undefined') {  // we had a response
          psychoJS.experiment.addData('key_pracend.rt', key_pracend.rt);
          psychoJS.experiment.addData('key_pracend.duration', key_pracend.duration);
          routineTimer.reset();
          }
      
      key_pracend.stop();
      // Run 'End Routine' code from code_pracend
      k = (key_pracend.keys && key_pracend.keys.length) ? key_pracend.keys[0] : '';
      pracDone = (String(k) === '1' || String(k) === 'num_1') ? 1 : 0;
      psychoJS.experiment.addData('phase', 'practice_end');
      psychoJS.experiment.addData('pracDone', pracDone);
      // the Routine "pracend" was not non-slip safe, so reset the non-slip timer
      routineTimer.reset();
      
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  
var exp_introMaxDurationReached;
var _key_expintro_allKeys;
var exp_introMaxDuration;
var exp_introComponents;
function exp_introRoutineBegin(snapshot) {
    return async function () {
      TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
      
      //--- Prepare to start Routine 'exp_intro' ---
      t = 0;
      frameN = -1;
      continueRoutine = true; // until we're told otherwise
      // keep track of whether this Routine was forcibly ended
      routineForceEnded = false;
      exp_introClock.reset();
      routineTimer.reset();
      exp_introMaxDurationReached = false;
      // update component parameters for each repeat
      key_expintro.keys = undefined;
      key_expintro.rt = undefined;
      _key_expintro_allKeys = [];
      psychoJS.experiment.addData('exp_intro.started', globalClock.getTime());
      exp_introMaxDuration = null
      // keep track of which components have finished
      exp_introComponents = [];
      exp_introComponents.push(img_expintro);
      exp_introComponents.push(key_expintro);
      
      for (const thisComponent of exp_introComponents)
        if ('status' in thisComponent)
          thisComponent.status = PsychoJS.Status.NOT_STARTED;
      return Scheduler.Event.NEXT;
    }
  }
  
  
function exp_introRoutineEachFrame() {
    return async function () {
      //--- Loop for each frame of Routine 'exp_intro' ---
      // get current time
      t = exp_introClock.getTime();
      frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
      // update/draw components on each frame
      
      // *img_expintro* updates
      if (t >= 0 && img_expintro.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        img_expintro.tStart = t;  // (not accounting for frame time here)
        img_expintro.frameNStart = frameN;  // exact frame index
        
        img_expintro.setAutoDraw(true);
      }
      
      
      // if img_expintro is active this frame...
      if (img_expintro.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = 0 + 10.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (img_expintro.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        img_expintro.tStop = t;  // not accounting for scr refresh
        img_expintro.frameNStop = frameN;  // exact frame index
        // update status
        img_expintro.status = PsychoJS.Status.FINISHED;
        img_expintro.setAutoDraw(false);
      }
      
      
      // *key_expintro* updates
      if (t >= 0.0 && key_expintro.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        key_expintro.tStart = t;  // (not accounting for frame time here)
        key_expintro.frameNStart = frameN;  // exact frame index
        
        // keyboard checking is just starting
        psychoJS.window.callOnFlip(function() { key_expintro.clock.reset(); });  // t=0 on next screen flip
        psychoJS.window.callOnFlip(function() { key_expintro.start(); }); // start on screen flip
        psychoJS.window.callOnFlip(function() { key_expintro.clearEvents(); });
      }
      
      // if key_expintro is active this frame...
      if (key_expintro.status === PsychoJS.Status.STARTED) {
        let theseKeys = key_expintro.getKeys({
          keyList: typeof ['space','return'] === 'string' ? [['space','return']] : ['space','return'], 
          waitRelease: false
        });
        _key_expintro_allKeys = _key_expintro_allKeys.concat(theseKeys);
        if (_key_expintro_allKeys.length > 0) {
          key_expintro.keys = _key_expintro_allKeys[0].name;  // just the first key pressed
          key_expintro.rt = _key_expintro_allKeys[0].rt;
          key_expintro.duration = _key_expintro_allKeys[0].duration;
          // a response ends the routine
          continueRoutine = false;
        }
      }
      
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      for (const thisComponent of exp_introComponents)
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
          break;
        }
      
      // refresh the screen if continuing
      if (continueRoutine) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  
function exp_introRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'exp_intro' ---
      for (const thisComponent of exp_introComponents) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      }
      psychoJS.experiment.addData('exp_intro.stopped', globalClock.getTime());
      // update the trial handler
      if (currentLoop instanceof MultiStairHandler) {
        currentLoop.addResponse(key_expintro.corr, level);
      }
      psychoJS.experiment.addData('key_expintro.keys', key_expintro.keys);
      if (typeof key_expintro.keys !== 'undefined') {  // we had a response
          psychoJS.experiment.addData('key_expintro.rt', key_expintro.rt);
          psychoJS.experiment.addData('key_expintro.duration', key_expintro.duration);
          routineTimer.reset();
          }
      
      key_expintro.stop();
      // the Routine "exp_intro" was not non-slip safe, so reset the non-slip timer
      routineTimer.reset();
      
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  
var beep_eMaxDurationReached;
var beep_eMaxDuration;
var beep_eComponents;
function beep_eRoutineBegin(snapshot) {
    return async function () {
      TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
      
      //--- Prepare to start Routine 'beep_e' ---
      t = 0;
      frameN = -1;
      continueRoutine = true; // until we're told otherwise
      // keep track of whether this Routine was forcibly ended
      routineForceEnded = false;
      beep_eClock.reset(routineTimer.getTime());
      routineTimer.add(0.100000);
      beep_eMaxDurationReached = false;
      // update component parameters for each repeat
      snd_beep_e.isFinished = false;
      snd_beep_e.secs=0.1;
      snd_beep_e.setVolume(1.0);
      psychoJS.experiment.addData('beep_e.started', globalClock.getTime());
      beep_eMaxDuration = 0.1
      // keep track of which components have finished
      beep_eComponents = [];
      beep_eComponents.push(snd_beep_e);
      
      for (const thisComponent of beep_eComponents)
        if ('status' in thisComponent)
          thisComponent.status = PsychoJS.Status.NOT_STARTED;
      return Scheduler.Event.NEXT;
    }
  }
  
  
function beep_eRoutineEachFrame() {
    return async function () {
      //--- Loop for each frame of Routine 'beep_e' ---
      // get current time
      t = beep_eClock.getTime();
      frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
      // update/draw components on each frame
      // is it time to end the Routine? (based on local clock)
      if (t > beep_eMaxDuration) {
          beep_eMaxDurationReached = true
          continueRoutine = false
      }
      if (snd_beep_e.status === STARTED) {
          snd_beep_e.isPlaying = true;
          if (t >= (snd_beep_e.getDuration() + snd_beep_e.tStart)) {
              snd_beep_e.isFinished = true;
          }
      }
      // start/stop snd_beep_e
      if (t >= 0.0 && snd_beep_e.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        snd_beep_e.tStart = t;  // (not accounting for frame time here)
        snd_beep_e.frameNStart = frameN;  // exact frame index
        
        psychoJS.window.callOnFlip(function(){ snd_beep_e.play(); });  // screen flip
        snd_beep_e.status = PsychoJS.Status.STARTED;
      }
      frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (snd_beep_e.status === PsychoJS.Status.STARTED && t >= frameRemains || snd_beep_e.isFinished) {
        // keep track of stop time/frame for later
        snd_beep_e.tStop = t;  // not accounting for scr refresh
        snd_beep_e.frameNStop = frameN;  // exact frame index
        // update status
        snd_beep_e.status = PsychoJS.Status.FINISHED;
        // stop playback
        snd_beep_e.stop();
      }
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      for (const thisComponent of beep_eComponents)
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
          break;
        }
      
      // refresh the screen if continuing
      if (continueRoutine && routineTimer.getTime() > 0) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  
function beep_eRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'beep_e' ---
      for (const thisComponent of beep_eComponents) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      }
      psychoJS.experiment.addData('beep_e.stopped', globalClock.getTime());
      snd_beep_e.stop();  // ensure sound has stopped at end of Routine
      if (routineForceEnded) {
          routineTimer.reset();} else if (beep_eMaxDurationReached) {
          beep_eClock.add(beep_eMaxDuration);
      } else {
          beep_eClock.add(0.100000);
      }
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  
var exp_trialMaxDurationReached;
var _key_iden_allKeys;
var exp_trialMaxDuration;
var exp_trialComponents;
function exp_trialRoutineBegin(snapshot) {
    return async function () {
      TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
      
      //--- Prepare to start Routine 'exp_trial' ---
      t = 0;
      frameN = -1;
      continueRoutine = true; // until we're told otherwise
      // keep track of whether this Routine was forcibly ended
      routineForceEnded = false;
      exp_trialClock.reset();
      routineTimer.reset();
      exp_trialMaxDurationReached = false;
      // update component parameters for each repeat
      snd_exp.isFinished = false;
      snd_exp.setValue(audioPath);
      snd_exp.secs=(StiDuration / 1000.0);
      snd_exp.setVolume(1.0);
      key_iden.keys = undefined;
      key_iden.rt = undefined;
      _key_iden_allKeys = [];
      psychoJS.experiment.addData('exp_trial.started', globalClock.getTime());
      exp_trialMaxDuration = null
      // keep track of which components have finished
      exp_trialComponents = [];
      exp_trialComponents.push(snd_exp);
      exp_trialComponents.push(fix_exp);
      exp_trialComponents.push(marks_exp);
      exp_trialComponents.push(key_iden);
      
      for (const thisComponent of exp_trialComponents)
        if ('status' in thisComponent)
          thisComponent.status = PsychoJS.Status.NOT_STARTED;
      return Scheduler.Event.NEXT;
    }
  }
  
  
function exp_trialRoutineEachFrame() {
    return async function () {
      //--- Loop for each frame of Routine 'exp_trial' ---
      // get current time
      t = exp_trialClock.getTime();
      frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
      // update/draw components on each frame
      if (snd_exp.status === STARTED) {
          snd_exp.isPlaying = true;
          if (t >= (snd_exp.getDuration() + snd_exp.tStart)) {
              snd_exp.isFinished = true;
          }
      }
      // start/stop snd_exp
      if (t >= 0.0 && snd_exp.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        snd_exp.tStart = t;  // (not accounting for frame time here)
        snd_exp.frameNStart = frameN;  // exact frame index
        
        psychoJS.window.callOnFlip(function(){ snd_exp.play(); });  // screen flip
        snd_exp.status = PsychoJS.Status.STARTED;
      }
      frameRemains = 0.0 + (StiDuration / 1000.0) - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (snd_exp.status === PsychoJS.Status.STARTED && t >= frameRemains || snd_exp.isFinished) {
        // keep track of stop time/frame for later
        snd_exp.tStop = t;  // not accounting for scr refresh
        snd_exp.frameNStop = frameN;  // exact frame index
        // update status
        snd_exp.status = PsychoJS.Status.FINISHED;
        // stop playback
        snd_exp.stop();
      }
      
      // *fix_exp* updates
      if (t >= ((StiDuration / 1000.0) + 1.0) && fix_exp.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        fix_exp.tStart = t;  // (not accounting for frame time here)
        fix_exp.frameNStart = frameN;  // exact frame index
        
        fix_exp.setAutoDraw(true);
      }
      
      
      // if fix_exp is active this frame...
      if (fix_exp.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = ((StiDuration / 1000.0) + 1.0) + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (fix_exp.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        fix_exp.tStop = t;  // not accounting for scr refresh
        fix_exp.frameNStop = frameN;  // exact frame index
        // update status
        fix_exp.status = PsychoJS.Status.FINISHED;
        fix_exp.setAutoDraw(false);
      }
      
      
      // *marks_exp* updates
      if (t >= ((StiDuration / 1000.0) + 1.5) && marks_exp.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        marks_exp.tStart = t;  // (not accounting for frame time here)
        marks_exp.frameNStart = frameN;  // exact frame index
        
        marks_exp.setAutoDraw(true);
      }
      
      
      // if marks_exp is active this frame...
      if (marks_exp.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = ((StiDuration / 1000.0) + 1.5) + 2.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (marks_exp.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        marks_exp.tStop = t;  // not accounting for scr refresh
        marks_exp.frameNStop = frameN;  // exact frame index
        // update status
        marks_exp.status = PsychoJS.Status.FINISHED;
        marks_exp.setAutoDraw(false);
      }
      
      
      // *key_iden* updates
      if (t >= ((StiDuration / 1000.0) + 1.5) && key_iden.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        key_iden.tStart = t;  // (not accounting for frame time here)
        key_iden.frameNStart = frameN;  // exact frame index
        
        // keyboard checking is just starting
        psychoJS.window.callOnFlip(function() { key_iden.clock.reset(); });  // t=0 on next screen flip
        psychoJS.window.callOnFlip(function() { key_iden.start(); }); // start on screen flip
        psychoJS.window.callOnFlip(function() { key_iden.clearEvents(); });
      }
      frameRemains = ((StiDuration / 1000.0) + 1.5) + 2.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (key_iden.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        key_iden.tStop = t;  // not accounting for scr refresh
        key_iden.frameNStop = frameN;  // exact frame index
        // update status
        key_iden.status = PsychoJS.Status.FINISHED;
        frameRemains = ((StiDuration / 1000.0) + 1.5) + 2.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
        if (key_iden.status === PsychoJS.Status.STARTED && t >= frameRemains) {
          // keep track of stop time/frame for later
          key_iden.tStop = t;  // not accounting for scr refresh
          key_iden.frameNStop = frameN;  // exact frame index
          // update status
          key_iden.status = PsychoJS.Status.FINISHED;
          key_iden.status = PsychoJS.Status.FINISHED;
            }
          
        }
        
        // if key_iden is active this frame...
        if (key_iden.status === PsychoJS.Status.STARTED) {
          let theseKeys = key_iden.getKeys({
            keyList: typeof ['1','2','num_1','num_2'] === 'string' ? [['1','2','num_1','num_2']] : ['1','2','num_1','num_2'], 
            waitRelease: false
          });
          _key_iden_allKeys = _key_iden_allKeys.concat(theseKeys);
          if (_key_iden_allKeys.length > 0) {
            key_iden.keys = _key_iden_allKeys[0].name;  // just the first key pressed
            key_iden.rt = _key_iden_allKeys[0].rt;
            key_iden.duration = _key_iden_allKeys[0].duration;
            // a response ends the routine
            continueRoutine = false;
          }
        }
        
        // check for quit (typically the Esc key)
        if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
          return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
        }
        
        // check if the Routine should terminate
        if (!continueRoutine) {  // a component has requested a forced-end of Routine
          routineForceEnded = true;
          return Scheduler.Event.NEXT;
        }
        
        continueRoutine = false;  // reverts to True if at least one component still running
        for (const thisComponent of exp_trialComponents)
          if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
            continueRoutine = true;
            break;
          }
        
        // refresh the screen if continuing
        if (continueRoutine) {
          return Scheduler.Event.FLIP_REPEAT;
        } else {
          return Scheduler.Event.NEXT;
        }
      };
    }
    
    
var showBreak;
function exp_trialRoutineEnd(snapshot) {
      return async function () {
        //--- Ending Routine 'exp_trial' ---
        for (const thisComponent of exp_trialComponents) {
          if (typeof thisComponent.setAutoDraw === 'function') {
            thisComponent.setAutoDraw(false);
          }
        }
        psychoJS.experiment.addData('exp_trial.stopped', globalClock.getTime());
        snd_exp.stop();  // ensure sound has stopped at end of Routine
        // update the trial handler
        if (currentLoop instanceof MultiStairHandler) {
          currentLoop.addResponse(key_iden.corr, level);
        }
        psychoJS.experiment.addData('key_iden.keys', key_iden.keys);
        if (typeof key_iden.keys !== 'undefined') {  // we had a response
            psychoJS.experiment.addData('key_iden.rt', key_iden.rt);
            psychoJS.experiment.addData('key_iden.duration', key_iden.duration);
            routineTimer.reset();
            }
        
        key_iden.stop();
        // Run 'End Routine' code from code_exp
        k = (key_iden.keys && key_iden.keys.length) ? String(key_iden.keys[0]) : '';
        MAP = {'num_1': '1', 'num_2': '2'};
        resp = (MAP[k] !== undefined) ? MAP[k] : k;
        ansKey = (mySys === 'A') ? Number(AnsA) : Number(AnsB);
        acc = (resp === String(ansKey)) ? 1 : 0;
        psychoJS.experiment.addData('ansKey', ansKey);
        psychoJS.experiment.addData('Sys', mySys);
        psychoJS.experiment.addData('Ver', myVer);
        psychoJS.experiment.addData('resp', resp);
        psychoJS.experiment.addData('respKey', k);
        psychoJS.experiment.addData('acc', acc);
        psychoJS.experiment.addData('phase', 'exp');
        psychoJS.experiment.addData('rt', ((key_iden.keys && key_iden.keys.length) ? key_iden.rt : ''));
        showBreak = (Number(Trialcount) % 128 === 0) && (Number(Trialcount) <= 384);
        // the Routine "exp_trial" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset();
        
        // Routines running outside a loop should always advance the datafile row
        if (currentLoop === psychoJS.experiment) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        return Scheduler.Event.NEXT;
      }
    }
    
    
var itiMaxDurationReached;
var itiMaxDuration;
var itiComponents;
function itiRoutineBegin(snapshot) {
      return async function () {
        TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
        
        //--- Prepare to start Routine 'iti' ---
        t = 0;
        frameN = -1;
        continueRoutine = true; // until we're told otherwise
        // keep track of whether this Routine was forcibly ended
        routineForceEnded = false;
        itiClock.reset(routineTimer.getTime());
        routineTimer.add(0.400000);
        itiMaxDurationReached = false;
        // update component parameters for each repeat
        psychoJS.experiment.addData('iti.started', globalClock.getTime());
        itiMaxDuration = 0.4
        // keep track of which components have finished
        itiComponents = [];
        
        for (const thisComponent of itiComponents)
          if ('status' in thisComponent)
            thisComponent.status = PsychoJS.Status.NOT_STARTED;
        return Scheduler.Event.NEXT;
      }
    }
    
    
function itiRoutineEachFrame() {
      return async function () {
        //--- Loop for each frame of Routine 'iti' ---
        // get current time
        t = itiClock.getTime();
        frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
        // update/draw components on each frame
        // is it time to end the Routine? (based on local clock)
        if (t > itiMaxDuration) {
            itiMaxDurationReached = true
            continueRoutine = false
        }
        // check for quit (typically the Esc key)
        if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
          return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
        }
        
        // check if the Routine should terminate
        if (!continueRoutine) {  // a component has requested a forced-end of Routine
          routineForceEnded = true;
          return Scheduler.Event.NEXT;
        }
        
        continueRoutine = false;  // reverts to True if at least one component still running
        for (const thisComponent of itiComponents)
          if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
            continueRoutine = true;
            break;
          }
        
        // refresh the screen if continuing
        if (continueRoutine && routineTimer.getTime() > 0) {
          return Scheduler.Event.FLIP_REPEAT;
        } else {
          return Scheduler.Event.NEXT;
        }
      };
    }
    
    
function itiRoutineEnd(snapshot) {
      return async function () {
        //--- Ending Routine 'iti' ---
        for (const thisComponent of itiComponents) {
          if (typeof thisComponent.setAutoDraw === 'function') {
            thisComponent.setAutoDraw(false);
          }
        }
        psychoJS.experiment.addData('iti.stopped', globalClock.getTime());
        if (routineForceEnded) {
            routineTimer.reset();} else if (itiMaxDurationReached) {
            itiClock.add(itiMaxDuration);
        } else {
            itiClock.add(0.400000);
        }
        // Routines running outside a loop should always advance the datafile row
        if (currentLoop === psychoJS.experiment) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        return Scheduler.Event.NEXT;
      }
    }
    
    
var break_screenMaxDurationReached;
var _key_break_allKeys;
var break_screenMaxDuration;
var break_screenComponents;
function break_screenRoutineBegin(snapshot) {
      return async function () {
        TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
        
        //--- Prepare to start Routine 'break_screen' ---
        t = 0;
        frameN = -1;
        continueRoutine = true; // until we're told otherwise
        // keep track of whether this Routine was forcibly ended
        routineForceEnded = false;
        break_screenClock.reset();
        routineTimer.reset();
        break_screenMaxDurationReached = false;
        // update component parameters for each repeat
        // Run 'Begin Routine' code from code_break
        breakText = '第 ' + String(Part) + ' / 4 部分结束';
        key_break.keys = undefined;
        key_break.rt = undefined;
        _key_break_allKeys = [];
        psychoJS.experiment.addData('break_screen.started', globalClock.getTime());
        // skip this Routine if its 'Skip if' condition is True
        continueRoutine = continueRoutine && !((! showBreak));
        maxDurationReached = false
        break_screenMaxDuration = null
        // keep track of which components have finished
        break_screenComponents = [];
        break_screenComponents.push(img_break);
        break_screenComponents.push(txt_part);
        break_screenComponents.push(key_break);
        
        for (const thisComponent of break_screenComponents)
          if ('status' in thisComponent)
            thisComponent.status = PsychoJS.Status.NOT_STARTED;
        return Scheduler.Event.NEXT;
      }
    }
    
    
function break_screenRoutineEachFrame() {
      return async function () {
        //--- Loop for each frame of Routine 'break_screen' ---
        // get current time
        t = break_screenClock.getTime();
        frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
        // update/draw components on each frame
        
        // *img_break* updates
        if (t >= 0 && img_break.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          img_break.tStart = t;  // (not accounting for frame time here)
          img_break.frameNStart = frameN;  // exact frame index
          
          img_break.setAutoDraw(true);
        }
        
        
        // if img_break is active this frame...
        if (img_break.status === PsychoJS.Status.STARTED) {
        }
        
        frameRemains = 0 + 10.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
        if (img_break.status === PsychoJS.Status.STARTED && t >= frameRemains) {
          // keep track of stop time/frame for later
          img_break.tStop = t;  // not accounting for scr refresh
          img_break.frameNStop = frameN;  // exact frame index
          // update status
          img_break.status = PsychoJS.Status.FINISHED;
          img_break.setAutoDraw(false);
        }
        
        
        // *txt_part* updates
        if (t >= 0 && txt_part.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          txt_part.tStart = t;  // (not accounting for frame time here)
          txt_part.frameNStart = frameN;  // exact frame index
          
          txt_part.setAutoDraw(true);
        }
        
        
        // if txt_part is active this frame...
        if (txt_part.status === PsychoJS.Status.STARTED) {
        }
        
        frameRemains = 0 + 10.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
        if (txt_part.status === PsychoJS.Status.STARTED && t >= frameRemains) {
          // keep track of stop time/frame for later
          txt_part.tStop = t;  // not accounting for scr refresh
          txt_part.frameNStop = frameN;  // exact frame index
          // update status
          txt_part.status = PsychoJS.Status.FINISHED;
          txt_part.setAutoDraw(false);
        }
        
        
        // *key_break* updates
        if (t >= 0.0 && key_break.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          key_break.tStart = t;  // (not accounting for frame time here)
          key_break.frameNStart = frameN;  // exact frame index
          
          // keyboard checking is just starting
          psychoJS.window.callOnFlip(function() { key_break.clock.reset(); });  // t=0 on next screen flip
          psychoJS.window.callOnFlip(function() { key_break.start(); }); // start on screen flip
          psychoJS.window.callOnFlip(function() { key_break.clearEvents(); });
        }
        
        // if key_break is active this frame...
        if (key_break.status === PsychoJS.Status.STARTED) {
          let theseKeys = key_break.getKeys({
            keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
            waitRelease: false
          });
          _key_break_allKeys = _key_break_allKeys.concat(theseKeys);
          if (_key_break_allKeys.length > 0) {
            key_break.keys = _key_break_allKeys[0].name;  // just the first key pressed
            key_break.rt = _key_break_allKeys[0].rt;
            key_break.duration = _key_break_allKeys[0].duration;
            // a response ends the routine
            continueRoutine = false;
          }
        }
        
        // check for quit (typically the Esc key)
        if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
          return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
        }
        
        // check if the Routine should terminate
        if (!continueRoutine) {  // a component has requested a forced-end of Routine
          routineForceEnded = true;
          return Scheduler.Event.NEXT;
        }
        
        continueRoutine = false;  // reverts to True if at least one component still running
        for (const thisComponent of break_screenComponents)
          if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
            continueRoutine = true;
            break;
          }
        
        // refresh the screen if continuing
        if (continueRoutine) {
          return Scheduler.Event.FLIP_REPEAT;
        } else {
          return Scheduler.Event.NEXT;
        }
      };
    }
    
    
function break_screenRoutineEnd(snapshot) {
      return async function () {
        //--- Ending Routine 'break_screen' ---
        for (const thisComponent of break_screenComponents) {
          if (typeof thisComponent.setAutoDraw === 'function') {
            thisComponent.setAutoDraw(false);
          }
        }
        psychoJS.experiment.addData('break_screen.stopped', globalClock.getTime());
        // update the trial handler
        if (currentLoop instanceof MultiStairHandler) {
          currentLoop.addResponse(key_break.corr, level);
        }
        psychoJS.experiment.addData('key_break.keys', key_break.keys);
        if (typeof key_break.keys !== 'undefined') {  // we had a response
            psychoJS.experiment.addData('key_break.rt', key_break.rt);
            psychoJS.experiment.addData('key_break.duration', key_break.duration);
            routineTimer.reset();
            }
        
        key_break.stop();
        // the Routine "break_screen" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset();
        
        // Routines running outside a loop should always advance the datafile row
        if (currentLoop === psychoJS.experiment) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        return Scheduler.Event.NEXT;
      }
    }
    
    
var end_screenMaxDurationReached;
var _key_end_allKeys;
var end_screenMaxDuration;
var end_screenComponents;
function end_screenRoutineBegin(snapshot) {
      return async function () {
        TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
        
        //--- Prepare to start Routine 'end_screen' ---
        t = 0;
        frameN = -1;
        continueRoutine = true; // until we're told otherwise
        // keep track of whether this Routine was forcibly ended
        routineForceEnded = false;
        end_screenClock.reset();
        routineTimer.reset();
        end_screenMaxDurationReached = false;
        // update component parameters for each repeat
        key_end.keys = undefined;
        key_end.rt = undefined;
        _key_end_allKeys = [];
        psychoJS.experiment.addData('end_screen.started', globalClock.getTime());
        end_screenMaxDuration = null
        // keep track of which components have finished
        end_screenComponents = [];
        end_screenComponents.push(img_end);
        end_screenComponents.push(key_end);
        
        for (const thisComponent of end_screenComponents)
          if ('status' in thisComponent)
            thisComponent.status = PsychoJS.Status.NOT_STARTED;
        return Scheduler.Event.NEXT;
      }
    }
    
    
function end_screenRoutineEachFrame() {
      return async function () {
        //--- Loop for each frame of Routine 'end_screen' ---
        // get current time
        t = end_screenClock.getTime();
        frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
        // update/draw components on each frame
        
        // *img_end* updates
        if (t >= 0 && img_end.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          img_end.tStart = t;  // (not accounting for frame time here)
          img_end.frameNStart = frameN;  // exact frame index
          
          img_end.setAutoDraw(true);
        }
        
        
        // if img_end is active this frame...
        if (img_end.status === PsychoJS.Status.STARTED) {
        }
        
        frameRemains = 0 + 10.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
        if (img_end.status === PsychoJS.Status.STARTED && t >= frameRemains) {
          // keep track of stop time/frame for later
          img_end.tStop = t;  // not accounting for scr refresh
          img_end.frameNStop = frameN;  // exact frame index
          // update status
          img_end.status = PsychoJS.Status.FINISHED;
          img_end.setAutoDraw(false);
        }
        
        
        // *key_end* updates
        if (t >= 0.0 && key_end.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          key_end.tStart = t;  // (not accounting for frame time here)
          key_end.frameNStart = frameN;  // exact frame index
          
          // keyboard checking is just starting
          psychoJS.window.callOnFlip(function() { key_end.clock.reset(); });  // t=0 on next screen flip
          psychoJS.window.callOnFlip(function() { key_end.start(); }); // start on screen flip
          psychoJS.window.callOnFlip(function() { key_end.clearEvents(); });
        }
        
        // if key_end is active this frame...
        if (key_end.status === PsychoJS.Status.STARTED) {
          let theseKeys = key_end.getKeys({
            keyList: typeof ['space','escape'] === 'string' ? [['space','escape']] : ['space','escape'], 
            waitRelease: false
          });
          _key_end_allKeys = _key_end_allKeys.concat(theseKeys);
          if (_key_end_allKeys.length > 0) {
            key_end.keys = _key_end_allKeys[0].name;  // just the first key pressed
            key_end.rt = _key_end_allKeys[0].rt;
            key_end.duration = _key_end_allKeys[0].duration;
            // a response ends the routine
            continueRoutine = false;
          }
        }
        
        // check for quit (typically the Esc key)
        if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
          return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
        }
        
        // check if the Routine should terminate
        if (!continueRoutine) {  // a component has requested a forced-end of Routine
          routineForceEnded = true;
          return Scheduler.Event.NEXT;
        }
        
        continueRoutine = false;  // reverts to True if at least one component still running
        for (const thisComponent of end_screenComponents)
          if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
            continueRoutine = true;
            break;
          }
        
        // refresh the screen if continuing
        if (continueRoutine) {
          return Scheduler.Event.FLIP_REPEAT;
        } else {
          return Scheduler.Event.NEXT;
        }
      };
    }
    
    
function end_screenRoutineEnd(snapshot) {
      return async function () {
        //--- Ending Routine 'end_screen' ---
        for (const thisComponent of end_screenComponents) {
          if (typeof thisComponent.setAutoDraw === 'function') {
            thisComponent.setAutoDraw(false);
          }
        }
        psychoJS.experiment.addData('end_screen.stopped', globalClock.getTime());
        // update the trial handler
        if (currentLoop instanceof MultiStairHandler) {
          currentLoop.addResponse(key_end.corr, level);
        }
        psychoJS.experiment.addData('key_end.keys', key_end.keys);
        if (typeof key_end.keys !== 'undefined') {  // we had a response
            psychoJS.experiment.addData('key_end.rt', key_end.rt);
            psychoJS.experiment.addData('key_end.duration', key_end.duration);
            routineTimer.reset();
            }
        
        key_end.stop();
        // the Routine "end_screen" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset();
        
        // Routines running outside a loop should always advance the datafile row
        if (currentLoop === psychoJS.experiment) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        return Scheduler.Event.NEXT;
      }
    }
    
    
function importConditions(currentLoop) {
      return async function () {
        psychoJS.importAttributes(currentLoop.getCurrentTrial());
        return Scheduler.Event.NEXT;
        };
    }
    
    
async function quitPsychoJS(message, isCompleted) {
      // Check for and save orphaned data
      if (psychoJS.experiment.isEntryEmpty()) {
        psychoJS.experiment.nextEntry();
      }
      psychoJS.window.close();
      psychoJS.quit({message: message, isCompleted: isCompleted});
      
      return Scheduler.Event.QUIT;
    }
