import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { Provider, useSelector } from 'react-redux';
import { store } from './app/store';


const ThemedApp = () => {
  const theme = useSelector((state) => state.theme.mode);

  React.useEffect(() => {
    document.body.className = theme; // Add class to <body>
  }, [theme]);

  return <App />;
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <ThemedApp />
    </Provider>
  </React.StrictMode>
);
