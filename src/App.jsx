import "./App.css";

import { generateUsers } from "./utils/generate-user-data";

export const USERS_LIST = generateUsers(500);

function App() {
  return (
    <div className="container">
      <h3>User Details:</h3>
      <div style={{ display: "flex", rowGap: "10px", flexDirection: "column" }}>
        <p style={{ textAlign: "center", fontSize: 20 }}>Filtering:</p>
        <div className="search-container">
          <label>
            Name:
            <input type="text" placeholder="Type to search..." />
          </label>
        </div>
      </div>
      <hr width="100%" />
      <p>Data</p>
      <table></table>
    </div>
  );
}

export default App;
