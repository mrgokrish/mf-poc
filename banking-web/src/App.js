import React, { useState, useEffect } from 'react';

import './App.css';

const AuthMicrofrontend = ({ onUserLogin }) => {

  const [email, setEmail] = useState('');

  const [password, setPassword] = useState('');

const AuthMicrofrontend = ({ onUserLogin }) => {interface User {

  // Hardcoded users

  const USERS = {  const [email, setEmail] = useState('');  email: string;

    'user1@bank.com': { password: 'pass123', name: 'John Doe', accountType: 'premium' },

    'user2@bank.com': { password: 'pass456', name: 'Jane Smith', accountType: 'standard' }  const [password, setPassword] = useState('');  name: string;

  };

  accountType: string;

  const handleLogin = () => {

    const user = USERS[email];  // Hardcoded users}

    

    if (user && user.password === password) {  const USERS = {

      onUserLogin({

        email,    'user1@bank.com': { password: 'pass123', name: 'John Doe', accountType: 'premium' },interface MicrofrontendConfig {

        name: user.name,

        accountType: user.accountType    'user2@bank.com': { password: 'pass456', name: 'Jane Smith', accountType: 'standard' }  name: string;

      });

    } else {  };  version: string;

      alert('Invalid credentials');

    }  bundleUrl: string;

  };

  const handleLogin = () => {}

  return (

    <div className="auth-container">    const user = USERS[email];

      <h2>Banking App Login</h2>

          const AuthMicrofrontend: React.FC<{ onUserLogin: (user: User) => void }> = ({ onUserLogin }) => {

      <input

        type="email"    if (user && user.password === password) {  const [email, setEmail] = useState('');

        placeholder="Email"

        value={email}      onUserLogin({  const [password, setPassword] = useState('');

        onChange={(e) => setEmail(e.target.value)}

        className="input"        email,

      />

              name: user.name,  // Hardcoded users

      <input

        type="password"        accountType: user.accountType  const USERS: Record<string, { password: string; name: string; accountType: string }> = {

        placeholder="Password"

        value={password}      });    'user1@bank.com': { password: 'pass123', name: 'John Doe', accountType: 'premium' },

        onChange={(e) => setPassword(e.target.value)}

        className="input"    } else {    'user2@bank.com': { password: 'pass456', name: 'Jane Smith', accountType: 'standard' }

      />

            alert('Invalid credentials');  };

      <button onClick={handleLogin} className="button">Login</button>

    }

      <div className="demo-credentials">

        <h3>Demo Credentials:</h3>  };  const handleLogin = () => {

        <p>user1@bank.com / pass123 (Premium)</p>

        <p>user2@bank.com / pass456 (Standard)</p>    const user = USERS[email];

      </div>

    </div>  return (    

  );

};    <div className="auth-container">    if (user && user.password === password) {



const CreditCardMicrofrontend = ({ user, onLogout }) => {      <h2>Banking App Login</h2>      onUserLogin({

  const isPremium = user?.accountType === 'premium';

              email,

  const creditCardData = {

    premium: {      <input        name: user.name,

      cardNumber: '**** **** **** 1234',

      balance: '$15,750.00',        type="email"        accountType: user.accountType

      creditLimit: '$25,000.00',

      availableCredit: '$9,250.00',        placeholder="Email"      });

      rewards: '2,450 points'

    },        value={email}    } else {

    standard: {

      cardNumber: '**** **** **** 5678',        onChange={(e) => setEmail(e.target.value)}      alert('Invalid credentials');

      balance: '$3,200.00',

      creditLimit: '$10,000.00',        className="input"    }

      availableCredit: '$6,800.00',

      rewards: '320 points'      />  };

    }

  };      



  const cardData = creditCardData[user?.accountType] || creditCardData.standard;      <input  return (



  return (        type="password"    <div className="auth-container">

    <div className="credit-card-container">

      <div className="header">        placeholder="Password"      <h2>Banking App Login</h2>

        <h2>Welcome, {user?.name}!</h2>

        <button onClick={onLogout} className="logout-button">Logout</button>        value={password}      

      </div>

        onChange={(e) => setPassword(e.target.value)}      <input

      <div className={`card ${isPremium ? 'premium' : ''}`}>

        <h3>{isPremium ? 'Premium Credit Card' : 'Standard Credit Card'}</h3>        className="input"        type="email"

        <p className="card-number">{cardData.cardNumber}</p>

        <p className="card-holder">{user?.name}</p>      />        placeholder="Email"

      </div>

              value={email}

      <div className="balance-section">

        <h3>Account Overview</h3>      <button onClick={handleLogin} className="button">Login</button>        onChange={(e) => setEmail(e.target.value)}

        

        <div className="balance-item">        className="input"

          <span>Current Balance</span>

          <span>{cardData.balance}</span>      <div className="demo-credentials">      />

        </div>

        <h3>Demo Credentials:</h3>      

        <div className="balance-item">

          <span>Credit Limit</span>        <p>user1@bank.com / pass123 (Premium)</p>      <input

          <span>{cardData.creditLimit}</span>

        </div>        <p>user2@bank.com / pass456 (Standard)</p>        type="password"



        <div className="balance-item">      </div>        placeholder="Password"

          <span>Available Credit</span>

          <span className="available">{cardData.availableCredit}</span>    </div>        value={password}

        </div>

  );        onChange={(e) => setPassword(e.target.value)}

        {isPremium && (

          <div className="balance-item">};        className="input"

            <span>Reward Points</span>

            <span className="rewards">{cardData.rewards}</span>      />

          </div>

        )}const CreditCardMicrofrontend = ({ user, onLogout }) => {      

      </div>

  const isPremium = user?.accountType === 'premium';      <button onClick={handleLogin} className="button">Login</button>

      {isPremium && (

        <div className="premium-features">

          <h3>Premium Benefits</h3>

          <ul>  const creditCardData = {      <div className="demo-credentials">

            <li>2x Reward Points</li>

            <li>Airport Lounge Access</li>    premium: {        <h3>Demo Credentials:</h3>

            <li>Concierge Service</li>

            <li>Travel Insurance</li>      cardNumber: '**** **** **** 1234',        <p>user1@bank.com / pass123 (Premium)</p>

          </ul>

        </div>      balance: '$15,750.00',        <p>user2@bank.com / pass456 (Standard)</p>

      )}

      creditLimit: '$25,000.00',      </div>

      <div className="quick-actions">

        <h3>Quick Actions</h3>      availableCredit: '$9,250.00',    </div>

        <button className="action-button">Pay Bill</button>

        <button className="action-button">View Statements</button>      rewards: '2,450 points'  );

        <button className="action-button">Transaction History</button>

      </div>    },};

    </div>

  );    standard: {

};

      cardNumber: '**** **** **** 5678',const CreditCardMicrofrontend: React.FC<{ user: User; onLogout: () => void }> = ({ user, onLogout }) => {

const MicrofrontendLoader = ({ microfrontendConfig, ...props }) => {

  const [loading, setLoading] = useState(true);      balance: '$3,200.00',  const isPremium = user?.accountType === 'premium';

  const [error, setError] = useState(null);

      creditLimit: '$10,000.00',

  useEffect(() => {

    if (!microfrontendConfig) return;      availableCredit: '$6,800.00',  const creditCardData = {



    // Simulate loading      rewards: '320 points'    premium: {

    const timer = setTimeout(() => {

      setLoading(false);    }      cardNumber: '**** **** **** 1234',

    }, 500);

  };      balance: '$15,750.00',

    return () => clearTimeout(timer);

  }, [microfrontendConfig]);      creditLimit: '$25,000.00',



  if (loading) {  const cardData = creditCardData[user?.accountType] || creditCardData.standard;      availableCredit: '$9,250.00',

    return (

      <div className="loader">      rewards: '2,450 points'

        <div>Loading...</div>

      </div>  return (    },

    );

  }    <div className="credit-card-container">    standard: {



  if (error) {      <div className="header">      cardNumber: '**** **** **** 5678',

    return (

      <div className="error">        <h2>Welcome, {user?.name}!</h2>      balance: '$3,200.00',

        Error: {error}

      </div>        <button onClick={onLogout} className="logout-button">Logout</button>      creditLimit: '$10,000.00',

    );

  }      </div>      availableCredit: '$6,800.00',



  if (microfrontendConfig.name === 'auth') {      rewards: '320 points'

    return <AuthMicrofrontend onUserLogin={props.onUserLogin} />;

  } else if (microfrontendConfig.name === 'creditcard') {      <div className={`card ${isPremium ? 'premium' : ''}`}>    }

    return <CreditCardMicrofrontend user={props.user} onLogout={props.onLogout} />;

  }        <h3>{isPremium ? 'Premium Credit Card' : 'Standard Credit Card'}</h3>  };



  return null;        <p className="card-number">{cardData.cardNumber}</p>

};

        <p className="card-holder">{user?.name}</p>  const cardData = creditCardData[user?.accountType] || creditCardData.standard;

const MicrofrontendRegistry = {

  loadRegistry: async () => {      </div>

    return {

      auth: {  return (

        name: 'auth',

        version: '1.0.0',      <div className="balance-section">    <div className="credit-card-container">

        bundleUrl: './microfrontends/auth-mf/index.js'

      },        <h3>Account Overview</h3>      <div className="header">

      creditcard: {

        name: 'creditcard',                <h2>Welcome, {user?.name}!</h2>

        version: '1.2.0',

        bundleUrl: './microfrontends/creditcard-mf/index.js'        <div className="balance-item">        <button onClick={onLogout} className="logout-button">Logout</button>

      }

    };          <span>Current Balance</span>      </div>

  }

};          <span>{cardData.balance}</span>



function App() {        </div>      <div className={`card ${isPremium ? 'premium' : ''}`}>

  const [microfrontends, setMicrofrontends] = useState({});

  const [user, setUser] = useState(null);        <h3>{isPremium ? 'Premium Credit Card' : 'Standard Credit Card'}</h3>



  useEffect(() => {        <div className="balance-item">        <p className="card-number">{cardData.cardNumber}</p>

    MicrofrontendRegistry.loadRegistry().then(setMicrofrontends);

  }, []);          <span>Credit Limit</span>        <p className="card-holder">{user?.name}</p>



  return (          <span>{cardData.creditLimit}</span>      </div>

    <div className="App">

      {!user ? (        </div>

        <MicrofrontendLoader

          microfrontendConfig={microfrontends.auth}      <div className="balance-section">

          onUserLogin={setUser}

        />        <div className="balance-item">        <h3>Account Overview</h3>

      ) : (

        <MicrofrontendLoader          <span>Available Credit</span>        

          microfrontendConfig={microfrontends.creditcard}

          user={user}          <span className="available">{cardData.availableCredit}</span>        <div className="balance-item">

          onLogout={() => setUser(null)}

        />        </div>          <span>Current Balance</span>

      )}

    </div>          <span>{cardData.balance}</span>

  );

}        {isPremium && (        </div>



export default App;          <div className="balance-item">

            <span>Reward Points</span>        <div className="balance-item">

            <span className="rewards">{cardData.rewards}</span>          <span>Credit Limit</span>

          </div>          <span>{cardData.creditLimit}</span>

        )}        </div>

      </div>

        <div className="balance-item">

      {isPremium && (          <span>Available Credit</span>

        <div className="premium-features">          <span className="available">{cardData.availableCredit}</span>

          <h3>Premium Benefits</h3>        </div>

          <ul>

            <li>2x Reward Points</li>        {isPremium && (

            <li>Airport Lounge Access</li>          <div className="balance-item">

            <li>Concierge Service</li>            <span>Reward Points</span>

            <li>Travel Insurance</li>            <span className="rewards">{cardData.rewards}</span>

          </ul>          </div>

        </div>        )}

      )}      </div>



      <div className="quick-actions">      {isPremium && (

        <h3>Quick Actions</h3>        <div className="premium-features">

        <button className="action-button">Pay Bill</button>          <h3>Premium Benefits</h3>

        <button className="action-button">View Statements</button>          <ul>

        <button className="action-button">Transaction History</button>            <li>2x Reward Points</li>

      </div>            <li>Airport Lounge Access</li>

    </div>            <li>Concierge Service</li>

  );            <li>Travel Insurance</li>

};          </ul>

        </div>

const MicrofrontendLoader = ({ microfrontendConfig, ...props }) => {      )}

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);      <div className="quick-actions">

        <h3>Quick Actions</h3>

  useEffect(() => {        <button className="action-button">Pay Bill</button>

    if (!microfrontendConfig) return;        <button className="action-button">View Statements</button>

        <button className="action-button">Transaction History</button>

    // Simulate loading      </div>

    const timer = setTimeout(() => {    </div>

      setLoading(false);  );

    }, 500);};



    return () => clearTimeout(timer);const MicrofrontendLoader: React.FC<{

  }, [microfrontendConfig]);  microfrontendConfig: MicrofrontendConfig;

  onUserLogin?: (user: User) => void;

  if (loading) {  user?: User;

    return (  onLogout?: () => void;

      <div className="loader">}> = ({ microfrontendConfig, ...props }) => {

        <div>Loading...</div>  const [loading, setLoading] = useState(true);

      </div>  const [error, setError] = useState<string | null>(null);

    );

  }  useEffect(() => {

    if (!microfrontendConfig) return;

  if (error) {

    return (    // Simulate loading

      <div className="error">    const timer = setTimeout(() => {

        Error: {error}      setLoading(false);

      </div>    }, 500);

    );

  }    return () => clearTimeout(timer);

  }, [microfrontendConfig]);

  if (microfrontendConfig.name === 'auth') {

    return <AuthMicrofrontend onUserLogin={props.onUserLogin} />;  if (loading) {

  } else if (microfrontendConfig.name === 'creditcard') {    return (

    return <CreditCardMicrofrontend user={props.user} onLogout={props.onLogout} />;      <div className="loader">

  }        <div>Loading...</div>

      </div>

  return null;    );

};  }



const MicrofrontendRegistry = {  if (error) {

  loadRegistry: async () => {    return (

    return {      <div className="error">

      auth: {        Error: {error}

        name: 'auth',      </div>

        version: '1.0.0',    );

        bundleUrl: './microfrontends/auth-mf/index.js'  }

      },

      creditcard: {  if (microfrontendConfig.name === 'auth') {

        name: 'creditcard',    return <AuthMicrofrontend onUserLogin={props.onUserLogin!} />;

        version: '1.2.0',  } else if (microfrontendConfig.name === 'creditcard') {

        bundleUrl: './microfrontends/creditcard-mf/index.js'    return <CreditCardMicrofrontend user={props.user!} onLogout={props.onLogout!} />;

      }  }

    };

  }  return null;

};};



function App() {const MicrofrontendRegistry = {

  const [microfrontends, setMicrofrontends] = useState({});  loadRegistry: async (): Promise<Record<string, MicrofrontendConfig>> => {

  const [user, setUser] = useState(null);    return {

      auth: {

  useEffect(() => {        name: 'auth',

    MicrofrontendRegistry.loadRegistry().then(setMicrofrontends);        version: '1.0.0',

  }, []);        bundleUrl: './microfrontends/auth-mf/index.js'

      },

  return (      creditcard: {

    <div className="App">        name: 'creditcard',

      {!user ? (        version: '1.2.0',

        <MicrofrontendLoader        bundleUrl: './microfrontends/creditcard-mf/index.js'

          microfrontendConfig={microfrontends.auth}      }

          onUserLogin={setUser}    };

        />  }

      ) : (};

        <MicrofrontendLoader

          microfrontendConfig={microfrontends.creditcard}function App() {

          user={user}  const [microfrontends, setMicrofrontends] = useState<Record<string, MicrofrontendConfig>>({});

          onLogout={() => setUser(null)}  const [user, setUser] = useState<User | null>(null);

        />

      )}  useEffect(() => {

    </div>    MicrofrontendRegistry.loadRegistry().then(setMicrofrontends);

  );  }, []);

}

  return (

export default App;    <div className="App">
      {!user ? (
        <MicrofrontendLoader
          microfrontendConfig={microfrontends.auth}
          onUserLogin={setUser}
        />
      ) : (
        <MicrofrontendLoader
          microfrontendConfig={microfrontends.creditcard}
          user={user}
          onLogout={() => setUser(null)}
        />
      )}
    </div>
  );
}

export default App;