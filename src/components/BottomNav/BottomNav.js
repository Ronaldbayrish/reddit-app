import React from 'react';
import './BottomNav.css';
import { NavLink } from 'react-router-dom';

function BottomNav(){
    return(
        <nav>
            <NavLink to='/' className="nv-item">🏠</NavLink>
            <NavLink to="/answers" className="nav-item">❓</NavLink>
            <NavLink to="/create" className="Nav-item">➕</NavLink>
            <NavLink to="chat"  className="nav-item">💬</NavLink>
            <NavLink to="/inbox"  className="nav-item">📥</NavLink>
        </nav>
    );
}

export default BottomNav;