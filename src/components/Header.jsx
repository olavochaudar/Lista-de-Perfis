import React from 'react';
import { FaHome } from 'react-icons/fa';
import { FaUserFriends } from 'react-icons/fa';
import { MdContactMail } from 'react-icons/md';
import styles from './header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Lista de Perfis</h1>
      <nav className={styles.nav}>
        <a href='#Home' className={styles.navItem}>
          <FaHome /> Home
        </a>
        <a href='#about' className={styles.navItem}>
          <FaUserFriends /> Sobre
        </a>
        <a href='#contact' className={styles.navItem}>
          <MdContactMail /> Contato
        </a>
      </nav>
    </header>
  );
};

export default Header;
