import './App.css' 

import DeepwokenImage from './assets/depwoken.webp'
import About from './pages/about.jsx'

function App() {

  const yourName = "Kenji Sakamoto";

  const currentYear = 2026;

  const favoriteColor = "Blue";

  return (

    <div>

      <h1>Hello, React!</h1>

      <h2>My name is {yourName}</h2>

      <p>I’m learning React in {currentYear}.</p>

      <p>This is my first React component!</p>

      <ul>
        <p>My favorite foods are:</p>
        <li>Curry Rice</li>
        <li>Rice</li>
        <li>Pho</li>
      </ul>

      <ul>
        <p>My favorite color is:</p>
        <li>{favoriteColor}</li>
      </ul>

      <img src={DeepwokenImage} alt="Deepwoken" />

    </div>

  );

}


export default App;
