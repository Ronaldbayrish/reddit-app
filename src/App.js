import React from 'react';
import PostPage from './pages/PostPage';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/NavBar/NavBar';
import BottomNav from './components/BottomNav/BottomNav';


import HomePage from './pages/HomePage';
import AnswerPage from './pages/AnswerPage';
import CreatePage from './pages/CreatePage';
import ChatPage from './pages/ChatPage';
import InboxPage from './pages/InboxPage';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/answers" element={<AnswerPage />}  />
            <Route path="/create" element={<CreatePage />}  />
            <Route path="/chat" element={<ChatPage />}  />
            <Route path="/inbox" element={<InboxPage />}  />
            <Route path="/post/:postId" element={<PostPage />} />

          </Routes>
        </main>

      <BottomNav />
      </div>
    </Router>
  );
}

export default App;
