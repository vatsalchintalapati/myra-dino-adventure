import { useGameState } from './hooks/useGameState';
import { StartScreen } from './components/StartScreen';
import { GameScreen } from './components/GameScreen';
import { VictoryScreen } from './components/VictoryScreen';

function App() {
  const screen = useGameState((s) => s.screen);

  return (
    <>
      {screen === 'start' && <StartScreen />}
      {screen === 'playing' && <GameScreen />}
      {screen === 'victory' && <VictoryScreen />}
    </>
  );
}

export default App;
