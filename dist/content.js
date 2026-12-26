// English editorial draft. Project facts are based on the owner's project history.
// Keep claims and screenshots in sync with the work; update individual entries as it develops.
const projectRepos = {
  gt: 'https://github.com/VEHICLE-PICK-KB/GT5-modifications-research/tree/master',
  ml: 'https://github.com/VEHICLE-PICK-KB/Speeduino-ML-AI',
  automation: 'https://github.com/VEHICLE-PICK-KB/FCC-Automation-CCC'
};
const projectMedia = {
  vehicle: {src:'assets/projects/gt5-vehicle-experiment.png',alt:'A modified Dodge Viper displayed in the Gran Turismo 5 garage.',title:'A vehicle experiment in GT5',caption:'My in-game screenshot from a vehicle modification experiment.'},
  records: {src:'assets/projects/gt5-record-inspection.png',alt:'A hexadecimal view of vehicle record data used during a Gran Turismo experiment.',title:'Inspecting the underlying records',caption:'A detail from record-level inspection during the vehicle experiments.'},
  ml: {src:'assets/projects/ml-workflow.svg',alt:'Workflow schematic showing recorded engine signals, data preparation, controlled scenarios and model evaluation.',title:'The data and modelling workflow',caption:'Project schematic. The labels describe relative operating risk, not measured knock events.'},
  diagnostics: {src:'assets/projects/diagnostic-process.svg',alt:'Diagnostic case schematic from RPM dropouts through sensor checks to ignition arcing and verification.',title:'From symptom to cause',caption:'A summary of the BMW ignition and ECU synchronisation investigation.'},
  automation: {src:'assets/projects/automation-flow.svg?v=0c8a02c61bc4',alt:'A browser extension workflow: observe the page, coordinate steps, handle changes and check the loop.',title:'Coordinating a browser workflow',caption:'',expandable:false,showCaption:false},
  method: {src:'assets/projects/systems-method.svg',alt:'A troubleshooting approach: establish a baseline, form a hypothesis, make a bounded change and verify.',title:'The investigation process',caption:'The same basic approach connects my software and hardware projects.'}
};
const privateResearch = [{label:'Research repository',href:projectRepos.gt,note:'Private repository. Access must be granted by the owner on GitHub.'}];
const mlSource = [{label:'Code & documentation',href:projectRepos.ml,note:'Project repository: processing tools, models and documentation.'}];
function projectEntry(name,title,description,tech,status,sections,images=[],links=[]){
  return {name,title,sub:'',description,tech,eyebrow:status,facts:[{label:'Type',value:status},{label:'My work',value:'Investigation & implementation'},{label:'Focus',value:tech.split(' · ')[0]}],sections,images,links};
}
const portfolioContent = {
  home: {
    title: 'From code to engine bay.',
    description: 'I’m Matias, a software developer and AI & Data Engineering student. I enjoy finding out how things work, why they fail and how to make them work better. For me, the best feeling is finally solving a problem that has been bugging me for months. My interests range from code and driving simulator internals to computer and other device hardware, and automotive engines.'
  },
  about: {
    intro: 'I like getting to the bottom of a problem.',
    description: 'My strongest motivation is understanding an existing system well enough to explain its behaviour and fix what is wrong. I work through symptoms, logs, code and measurements, then test whether the explanation holds. I’m studying for an M.Sc. in Artificial Intelligence & Data Engineering at the University of Vaasa. Outside my studies, that same curiosity leads me into game research, software automation, real engines and their management. This is a collection of the things I build, investigate and learn from.',
    skills: []
  },
  interests: [
    {title:'Cars & engineering',description:'Mechanical meets digital',intro:'I enjoy projects where software, electronics and a physical machine meet.',tech:'AUTOMOTIVE · ENGINE MANAGEMENT',sections:[['A long-running project','My 1989 BMW E32 is a hands-on way to learn about engine management, wiring, sensors and fault diagnosis. It has also supplied the real engine logs behind my machine-learning project.'],['Cars & motorsport','My interest in cars and engines goes beyond this project. I also have a motorsport background in Finnish folkracing (jokamiesluokka) and ice racing.']]},
    {title:'Games & simracing',description:'Behind the simulation',intro:'Gran Turismo and simracing combine my interest in cars with my interest in software.',tech:'SIMRACING · GAME DATA · EMULATION',sections:[['Below the surface','I like exploring how vehicle parameters, game data and the surrounding software produce the behaviour we see on screen. Modding gives me a reason to investigate those relationships carefully.'],['Experiment and compare','I enjoy tweaking game physics and changing how a game feels to play. Sometimes I aim for more realistic driving behaviour; other times I try more experimental setups just to see what happens.']]},
    {title:'Hardware & repairs',description:'Computers, phones & consoles',intro:'I enjoy diagnosing and repairing computers, phones, game consoles and their components.',tech:'HARDWARE · ELECTRONICS · DIAGNOSTICS',sections:[['Devices & components','The work ranges from hardware maintenance and replacing faulty parts to checking the condition of individual components. I’m interested in understanding what failed and whether the device can be brought back into use.'],['Learning by doing','I enjoy tracing how the components fit together and understanding the reason behind a working fix.']]},
  ],
  projects: {
    gt: projectEntry('GRAN TURISMO','Gran Turismo research & modding','I’ve played Gran Turismo since GT4, so the series is part of my own gaming history. Modding GT5 and GT6 lets me explore how the games I enjoy work beneath the surface.','POWERPC ASSEMBLY · ADHOC / ADC · GAME DATA · PYTHON','Ongoing personal research',[
      ['Game data & saves','The work includes save editing, vehicle records, game databases and combinations of vehicle components. Wheel and geometry experiments required comparing different car models, checking the rendered result and handling cases where the same adjustment did not work across every vehicle.'],
      ['Assembly & game-engine code','Some changes require working below the data and script layers. I have inspected PowerPC assembly and edited compiled game-engine code in EBOOT and EMAIN executables to change specific behaviour. The patched behaviour is checked in-game.'],
      ['Adhoc / ADC scripts','The script work involves inspecting and modifying Adhoc scripts compiled as ADC files. Examples include menu behaviour, camera controls, gameplay settings and course-selection experiments. Changes at this layer need to fit the surrounding game logic and the data it expects.'],
      ['Tools & local services','Python utilities support data inspection and repeated file operations. The wider project also includes local GT5 and GT6 server configuration, response-field investigations and log-based compatibility debugging. RPCS3 testing and PS3 console behaviour are treated as separate environments.']
    ],[projectMedia.vehicle,projectMedia.records],privateResearch),
    a1: projectEntry('GAME DATA','Game data & inspection tools','Understanding structured vehicle records and building small utilities to make repeated investigations easier.','PYTHON · DATA FORMATS · BINARY INSPECTION','Gran Turismo workstream',[
      ['The problem','A small visible change in a game can depend on several connected records. Editing values is only useful when I understand what they belong to and how the game uses them.'],
      ['The approach','I inspect the relevant data, compare known examples and use scripts for repetitive work. Sometimes real-time modding is beneficial to avoid constant restarts and to quickly test features before saving them.']
    ],[projectMedia.records],privateResearch),
    a2: projectEntry('VISUAL MODS','Wheel geometry & vehicle experiments','Iterative changes to vehicle appearance, wheel proportions and combinations of vehicle components.','VEHICLE DATA · GEOMETRY · TESTING','Gran Turismo workstream',[
      ['The investigation','A wheel change that looks right on one model does not necessarily work on another. Model differences and missing high-quality assets make a single universal adjustment unreliable.'],
      ['The process','I worked through multiple versions, compared the rendered results and used per-car fallbacks where needed. It was an exercise in identifying what can be generalised and what needs an explicit exception.']
    ],[projectMedia.vehicle],privateResearch),
    a3: projectEntry('ONLINE','Local server & compatibility diagnostics','Investigating local game-server behaviour, configuration and differences between emulator and console paths.','LOG ANALYSIS · CONFIGURATION · COMPATIBILITY','Gran Turismo workstream',[
      ['The scope','The server work is for my local setup. It involves understanding how the game, server responses and environment interact, and keeping GT5 and GT6 work separate.'],
      ['What I examine','Logs, connection behaviour, response fields and configuration provide clues when a feature fails. I compare a failing path with a working one and check the effect of a targeted change.'],
      ['Current boundary','Emulator testing and console testing are distinct. A working emulator path is not by itself proof that the same setup works on a PS3.']
    ],[projectMedia.method],privateResearch),
    a4: projectEntry('GAMEPLAY','Gameplay & stats modifications','A collection of changes to cameras, driving assists, collision behaviour and player stats in my Gran Turismo projects.','CAMERAS · DRIVING ASSISTS · STATS · PROGRESSION','Gran Turismo workstream',[
      ['Gameplay features','Examples include replay-camera tools, adjustments to gameplay controls, disabling selected driving assists and changes to collision behaviour.'],
      ['Stats & progression','The work also includes level-limit changes, XP and credit adjustments, and editing progression data. These features involve game data, Adhoc/ADC scripts or executable patches, depending on where the behaviour is implemented.']
    ],[],privateResearch),
    bmw: projectEntry('BMW PROJECT CAR','BMW M30 engine: automotive engineering project','A 1989 BMW 735i E32 with an M30 engine, a KKK K29 turbo, a manual gearbox and Speeduino engine management.','AUTOMOTIVE DIAGNOSTICS · SPEEDUINO · ELECTRONICS','Ongoing personal project',[
      ['The project','The car connects mechanical work with electronics and software. My work has included sensor wiring, ignition troubleshooting, ECU logging, and component repairs.'],
      ['The main problem','Heat-related cuts and RPM dropouts initially pointed towards the crank-signal path. Sensor and wiring checks were necessary, but they did not fully explain the behaviour.'],
      ['Following the evidence','Visible arcing from an ignition lead near the turbo provided a more direct clue. Reseating and rerouting the leads, improving clearance and adding insulation were followed by stable idle and the disappearance of the idle synchronisation losses.'],
      ['A second use for the data','The engine logs also became the starting point for my Speeduino machine-learning project, although its topic is not directly related to the original troubleshooting problem. The obtained logs offered a useful dataset for my study project.']
    ],[
      {src:'assets/projects/bmw-e32-exterior.webp',alt:'The dark grey BMW E32 project car, viewed from the front and side.',title:'BMW E32 project car',showCaption:false,expandable:false,featured:true},
      {src:'assets/projects/bmw-e32-driving.webp',alt:'A view from the BMW cabin showing the road, instrument cluster and additional gauges.',title:'On the road',showCaption:false,expandable:false},
      {src:'assets/projects/bmw-speeduino-dashboard.webp',alt:'The engine-management dashboard showing RPM, coolant temperature, air-fuel ratio, sync losses and other engine channels.',title:'Engine-management dashboard',showCaption:false,expandable:false}
    ],[]),
    b1: projectEntry('SENSOR SIGNALS','Sensors, wiring & the signal path','Checking the crank-sensor path methodically instead of assuming every RPM dropout has the same cause.','SENSORS · WIRING · MEASUREMENT','BMW diagnostic workstream',[
      ['What I checked','The investigation covered the VR sensor, its gap and mounting, cable condition, shielding and connections. A new sensor and a new shielded cable did not fully resolve the original symptom.'],
      ['What I learned','A plausible suspect can be part of the investigation without being the final explanation.']
    ],[projectMedia.diagnostics]),
    b2: projectEntry('IGNITION','Ignition interference & synchronisation loss','A case where a mechanical fit and an electrical interference problem appeared in the ECU logs.','ROOT-CAUSE ANALYSIS · IGNITION · ECU LOGS','BMW diagnostic case',[
      ['The evidence','One lead repeatedly came loose, and visible arcing was observed near the turbo. The ignition problem occurred alongside ECU synchronisation losses and RPM dropouts.'],
      ['The intervention','I reseated the leads, changed their routing, increased clearance and improved insulation. The idle became stable and the idle sync losses stopped after this work.'],
      ['The conclusion','The sync losses and irregular VR sensor readings were symptoms of an ignition fault.']
    ],[projectMedia.diagnostics]),
    b3: projectEntry('ECU LOGS','Engine logs as diagnostic evidence','Using recorded engine channels to connect a driver-visible symptom with the ECU’s view of the event.','SPEEDUINO · LOGGING · DATA ANALYSIS','BMW data workstream',[
      ['The work','RPM, injection behaviour and synchronisation-loss information helped frame the ignition investigation. The important part was relating channels to the same event rather than reading each in isolation.'],
      ['The connection to ML','The same logging workflow later supplied original data for the risk-modelling project. Converting and checking those records was a substantial part of that work.']
    ],[projectMedia.ml],[]),
    b4: projectEntry('SPEEDUINO','Engine management & ECU hardware','Speeduino connects the engine’s sensor signals with fuel injection and ignition control.','SPEEDUINO · FUEL & IGNITION · ECU HARDWARE','BMW engine-management workstream',[
      ['The system','Speeduino controls fuel injection and ignition timing using signals such as engine speed, manifold pressure and temperature. Its configuration brings together the engine’s sensors, injectors and ignition system.'],
      ['Circuit-board checks','The investigation during troubleshooting also included checking the condition of components on the ECU circuit board (VR conditioner, ignition drivers, injector MOSFETs and sensor grounds). This brought the hardware inside the controller into the troubleshooting process alongside the external sensors and wiring.']
    ],[]),
    it: projectEntry('FCC AUTOMATION','FCC Browser Automation','A Windows automation toolkit connecting freeCodeCamp navigation, code editors and the ChatGPT web interface through three Chrome extensions and an AutoHotkey v2 coordinator.','JAVASCRIPT · CHROME MV3 · AUTOHOTKEY V2','Personal automation project',[
      ['The workflow','The toolkit identifies the task, exports its instructions, collects the relevant editor content and sends a prompt to ChatGPT. It waits for a stable structured response before applying code or question answers.'],
      ['Verification and recovery','Code is matched to filenames and read back after insertion. Task feedback drives bounded correction attempts, while URL and document checks help reject responses that belong to an earlier page.'],
      ['Scope and development','External projects and unsupported task types remain manual. Development checks use DOM fixtures, simulated Chrome APIs and workflow integration tests; live behaviour still depends on the supported page structures.']
    ],[projectMedia.automation],[{label:'Project repository (private)',href:projectRepos.automation,note:'Private repository. Access must be granted by the owner on GitHub.'}]),
    ml: projectEntry('SPEEDUINO ML','Relative engine-risk modelling from ECU logs','An Applied Machine Learning project utilizing real Speeduino logs, controlled synthetic scenarios and supervised model comparison.','PYTHON · DATA PREPARATION · MACHINE LEARNING','Completed course project',[
      ['The question','Could operating conditions in my engine logs support a relative risk model without a knock sensor? The target was a risk label inferred from conditions, not a measurement or confirmation of a knock event.'],
      ['The data pipeline','I converted original MLG logs to CSV, removed engine-off observations and checked timing, types and continuity. The final model inputs were RPM, MAP, AFR, intake-air temperature and ignition advance.'],
      ['Scenarios and models','The recorded data contained too few risk observations for the intended comparison. I created controlled synthetic scenarios derived from real acceleration events, then compared Logistic Regression and Random Forest models.'],
      ['Evaluation and limits','The final evaluation separated original, synthetic and combined test data. Strong performance on synthetic scenarios cannot establish real-world knock detection: the original test data contained too few risk events for that conclusion. Understanding that limit is part of the result.']
    ],[],mlSource)
  }
};

// Feature nodes use the same case-study renderer as their parent project.
const featureNode=(name,title,description,tech,parent,sections,images,links)=>projectEntry(name,title,description,tech,parent+' workstream',sections,images,links);
Object.assign(portfolioContent.projects,{
  m1: featureNode('LOG DATA','ML: log conversion & preparation','Turning original MLG recordings into consistent model inputs.','PYTHON · MLG · CSV','Speeduino ML',[
    ['Preparing the recordings','I converted original MLG logs to CSV and checked channel types, scaling, timestamps and continuity. Engine-off observations were removed before modelling.'],
    ['The selected inputs','The final feature set contained RPM, MAP, AFR, intake-air temperature and ignition advance. Keeping the pipeline consistent made the model comparisons easier to interpret.']
  ],[projectMedia.ml],mlSource),
  m2: featureNode('SCENARIOS','ML: controlled synthetic scenarios','Exploring risk conditions that were rare in the recorded engine data.','SYNTHETIC DATA · OPERATING CONDITIONS','Speeduino ML',[
    ['Why scenarios were needed','The real recordings contained too few risk observations for the intended comparison. Controlled scenarios were derived from recorded acceleration events.'],
    ['What they represent','Changes to AFR, intake-air temperature and ignition advance describe hypothetical operating conditions. Their labels express inferred relative risk, not measured knock.']
  ],[projectMedia.ml],mlSource),
  m3: featureNode('MODELS','ML: baseline & model comparison','Comparing a simple baseline with a model that can capture more complex relationships.','LOGISTIC REGRESSION · RANDOM FOREST','Speeduino ML',[
    ['The comparison','I compared Logistic Regression with Random Forest using the prepared engine channels and controlled scenarios.'],
    ['The purpose','The project connects data preparation, supervised learning and interpretation to an engine I had already worked with.']
  ],[projectMedia.ml],mlSource),
  m4: featureNode('EVALUATION','ML: evaluation & limits','Separating model performance from claims the available data cannot support.','TEST DATA · MODEL EVALUATION','Speeduino ML',[
    ['Separate data origins','The final evaluation considered original, synthetic and combined test data separately. That distinction matters when many risk examples come from generated scenarios.'],
    ['The boundary','Good performance on synthetic scenarios does not establish real-world knock detection. The original test data contained too few risk events to validate that claim.']
  ],[projectMedia.ml],mlSource),
  f1: featureNode('PAGE STATE','FCC: task detection & navigation','Identifying the task type and earliest incomplete item from routes, visible controls and course structure.','TASK CLASSIFICATION · NAVIGATION · DOM','FCC automation',[
    ['Read before acting','The navigator supports legacy course lists, project grids and chapter/module layouts. It distinguishes editor tasks from questions and external projects using both route information and page controls.'],
    ['When to stop','Missing controls or ambiguous completion signals stop progression. External, notebook and service-URL tasks are left for manual handling.']
  ],[projectMedia.automation],portfolioContent.projects.it.links),
  f2: featureNode('WORKFLOW','FCC: coordinating windows, responses & editors','An AutoHotkey coordinator connects three extensions into one checked workflow across two Chrome windows.','AUTOHOTKEY V2 · STRUCTURED RESPONSES · EDITORS','FCC automation',[
    ['A stable handoff','The ChatGPT helper polls the latest response and checks that its content is stable before returning a structured ready signal. The coordinator checks the task URL before continuing.'],
    ['Target and verify','The editor helper matches code blocks to filenames and applies them sequentially. The coordinator reads the code back and compares it with the requested content, normalizing line endings and trailing newlines.']
  ],[projectMedia.automation],portfolioContent.projects.it.links),
  f3: featureNode('RECOVERY','FCC: bounded retries & recovery','Handling feedback, reloads and interruptions without letting stale work continue on a different page.','RETRY LIMITS · DOCUMENT IDENTITY · CANCELLATION','FCC automation',[
    ['Retry with context','Failed tasks can produce a new prompt containing the feedback and current editor content. Correction attempts and recovery restarts have configured limits.'],
    ['Keep state consistent','Document identifiers distinguish full reloads from route changes. The coordinator guards against overlapping steps and stale responses, supports cancellation, and blocks on unrecognised dialogs. These safeguards are still being refined and do not yet work reliably in every situation.']
  ],[projectMedia.automation],portfolioContent.projects.it.links),
  f4: featureNode('DOM CHANGES','FCC: adapting to changing page structures','Fine-tuning DOM detection across freeCodeCamp layouts, editor variants and changes to the ChatGPT response interface.','SELECTORS · READINESS · DOM FIXTURES','FCC automation',[
    ['Different structures, same intent','The helpers combine selectors, labels, visibility and route information to identify the relevant controls. Separate handling covers supported course layouts and response DOM variants.'],
    ['Check the transition too','A found element is not enough: readiness, response stability and the following transition also matter. DOM fixtures and workflow checks help examine these cases, while future page changes can still require updates.']
  ],[projectMedia.automation],portfolioContent.projects.it.links)
});
portfolioContent.projects.gt.name='GT MODDING';
portfolioContent.projects.it.name='FCC';

portfolioContent.projects.bmw.galleryTitle='Project photos';
