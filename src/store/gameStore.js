import { create } from 'zustand';

const initialGameState = {
  // Game mode
  gameMode: 'arcade', // 'arcade' | 'full' | 'derby' | 'training'
  
  // Score
  homeScore: 0,
  awayScore: 0,
  
  // Inning state
  inning: 1,
  isTopInning: true, // true = away team batting, false = home team batting
  maxInnings: 3, // 3 for arcade, 9 for full
  
  // Count
  balls: 0,
  strikes: 0,
  outs: 0,
  
  // Bases (true = runner on base)
  bases: [false, false, false], // [1st, 2nd, 3rd]
  
  // Game state
  gamePhase: 'menu', // 'menu' | 'pitching' | 'batting' | 'fielding' | 'baserunning' | 'between-innings' | 'game-over'
  isPaused: false,
  
  // Ball state
  ballInPlay: false,
  ballPosition: [0, 1, 0],
  ballVelocity: [0, 0, 0],
  
  // Pitch state
  currentPitch: null, // 'fastball' | 'curveball' | 'slider'
  pitchSpeed: 0,
  pitchInProgress: false,
  
  // Batting state
  swingTiming: null, // 'early' | 'perfect' | 'late' | null
  batContact: false,
  
  // Camera
  cameraMode: 'pitcher', // 'pitcher' | 'batter' | 'follow-ball' | 'field'
  
  // Player stats
  homeTeamStats: {
    hits: 0,
    runs: 0,
    errors: 0,
    battingAverage: 0
  },
  awayTeamStats: {
    hits: 0,
    runs: 0,
    errors: 0,
    battingAverage: 0
  },
  
  // Derby mode
  derbyRound: 1,
  derbyHomeRuns: 0,
  derbySwingsLeft: 10,
  
  // AI difficulty
  aiDifficulty: 'normal' // 'easy' | 'normal' | 'hard'
};

export const useGameStore = create((set, get) => ({
  ...initialGameState,
  
  // Actions
  setGameMode: (mode) => set({ 
    gameMode: mode,
    maxInnings: mode === 'full' ? 9 : 3
  }),
  
  startGame: () => set({ 
    ...initialGameState,
    gameMode: get().gameMode,
    maxInnings: get().maxInnings,
    gamePhase: 'pitching'
  }),
  
  resetGame: () => set(initialGameState),
  
  setPaused: (paused) => set({ isPaused: paused }),
  
  setGamePhase: (phase) => set({ gamePhase: phase }),
  
  setCameraMode: (mode) => set({ cameraMode: mode }),
  
  // Pitch actions
  throwPitch: (pitchType) => {
    const speeds = {
      fastball: 95,
      curveball: 78,
      slider: 85
    };
    set({
      currentPitch: pitchType,
      pitchSpeed: speeds[pitchType],
      pitchInProgress: true,
      gamePhase: 'batting'
    });
  },
  
  completePitch: (result) => {
    const state = get();
    
    if (result === 'strike') {
      const newStrikes = state.strikes + 1;
      if (newStrikes >= 3) {
        // Strikeout
        get().recordOut();
      } else {
        set({ strikes: newStrikes });
      }
    } else if (result === 'ball') {
      const newBalls = state.balls + 1;
      if (newBalls >= 4) {
        // Walk
        get().advanceRunners(true);
        set({ balls: 0, strikes: 0 });
      } else {
        set({ balls: newBalls });
      }
    }
    
    set({
      pitchInProgress: false,
      currentPitch: null,
      gamePhase: 'pitching'
    });
  },
  
  // Batting actions
  swing: (timing) => {
    set({ swingTiming: timing });
  },
  
  hitBall: (exitVelocity, launchAngle, direction) => {
    set({
      ballInPlay: true,
      batContact: true,
      gamePhase: 'fielding',
      cameraMode: 'follow-ball'
    });
  },
  
  // Fielding actions
  ballCaught: (isOut) => {
    if (isOut) {
      get().recordOut();
    }
    set({
      ballInPlay: false,
      batContact: false,
      gamePhase: 'pitching',
      cameraMode: 'pitcher',
      balls: 0,
      strikes: 0
    });
  },
  
  ballLanded: (zone) => {
    const state = get();
    // Determine hit type based on zone
    if (zone === 'homerun') {
      get().scoreHomeRun();
    } else if (zone === 'foul') {
      if (state.strikes < 2) {
        set({ strikes: state.strikes + 1 });
      }
      set({ 
        ballInPlay: false,
        gamePhase: 'pitching',
        cameraMode: 'pitcher'
      });
    } else {
      // Fair ball - advance runners
      get().recordHit(zone);
    }
  },
  
  recordHit: (hitType) => {
    const state = get();
    const battingTeam = state.isTopInning ? 'awayTeamStats' : 'homeTeamStats';
    
    set({
      [battingTeam]: {
        ...state[battingTeam],
        hits: state[battingTeam].hits + 1
      },
      balls: 0,
      strikes: 0,
      ballInPlay: false,
      gamePhase: 'pitching',
      cameraMode: 'pitcher'
    });
    
    // Advance runners based on hit type
    get().advanceRunners(false, hitType);
  },
  
  recordOut: () => {
    const state = get();
    const newOuts = state.outs + 1;
    
    if (newOuts >= 3) {
      // Half inning over
      get().nextHalfInning();
    } else {
      set({ 
        outs: newOuts,
        balls: 0,
        strikes: 0,
        gamePhase: 'pitching'
      });
    }
  },
  
  advanceRunners: (isWalk, hitType = 'single') => {
    const state = get();
    let bases = [...state.bases];
    let runsScored = 0;
    
    const advances = {
      single: 1,
      double: 2,
      triple: 3,
      homerun: 4
    };
    
    const advanceAmount = isWalk ? 1 : advances[hitType] || 1;
    
    // Move runners
    for (let i = 2; i >= 0; i--) {
      if (bases[i]) {
        const newBase = i + advanceAmount;
        if (newBase >= 3) {
          runsScored++;
          bases[i] = false;
        } else {
          bases[i] = false;
          bases[newBase] = true;
        }
      }
    }
    
    // Batter takes base
    if (hitType !== 'homerun') {
      const batterBase = Math.min(advanceAmount - 1, 2);
      bases[batterBase] = true;
    } else {
      runsScored++; // Batter scores on HR
    }
    
    const scoreKey = state.isTopInning ? 'awayScore' : 'homeScore';
    
    set({
      bases,
      [scoreKey]: state[scoreKey] + runsScored
    });
  },
  
  scoreHomeRun: () => {
    const state = get();
    const bases = state.bases;
    let runsScored = 1; // Batter
    
    // Count runners on base
    bases.forEach(runner => {
      if (runner) runsScored++;
    });
    
    const scoreKey = state.isTopInning ? 'awayScore' : 'homeScore';
    const statsKey = state.isTopInning ? 'awayTeamStats' : 'homeTeamStats';
    
    set({
      [scoreKey]: state[scoreKey] + runsScored,
      [statsKey]: {
        ...state[statsKey],
        hits: state[statsKey].hits + 1,
        runs: state[statsKey].runs + runsScored
      },
      bases: [false, false, false],
      balls: 0,
      strikes: 0,
      ballInPlay: false,
      gamePhase: 'pitching',
      cameraMode: 'pitcher'
    });
    
    // Derby mode
    if (state.gameMode === 'derby') {
      set({ derbyHomeRuns: state.derbyHomeRuns + 1 });
    }
  },
  
  nextHalfInning: () => {
    const state = get();
    
    if (!state.isTopInning) {
      // End of full inning
      if (state.inning >= state.maxInnings) {
        // Game over
        set({ gamePhase: 'game-over' });
        return;
      }
      set({
        inning: state.inning + 1,
        isTopInning: true,
        outs: 0,
        balls: 0,
        strikes: 0,
        bases: [false, false, false],
        gamePhase: 'between-innings'
      });
    } else {
      set({
        isTopInning: false,
        outs: 0,
        balls: 0,
        strikes: 0,
        bases: [false, false, false],
        gamePhase: 'between-innings'
      });
    }
    
    // Auto continue after delay
    setTimeout(() => {
      set({ gamePhase: 'pitching', cameraMode: 'pitcher' });
    }, 2000);
  },
  
  // Derby mode actions
  derbySwing: () => {
    const state = get();
    const newSwings = state.derbySwingsLeft - 1;
    
    if (newSwings <= 0) {
      set({ 
        derbySwingsLeft: 0,
        gamePhase: 'game-over'
      });
    } else {
      set({ derbySwingsLeft: newSwings });
    }
  },
  
  // Update ball physics
  updateBallPosition: (position, velocity) => set({
    ballPosition: position,
    ballVelocity: velocity
  }),
  
  setAIDifficulty: (difficulty) => set({ aiDifficulty: difficulty })
}));
