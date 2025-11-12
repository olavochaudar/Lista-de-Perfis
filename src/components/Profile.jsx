import React from 'react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import styles from './profile.module.css';

const Profile = (props) => {
  return (
    <div className={styles.container}>
      <img src={props.avatar} alt={props.name} className={styles.avatar} />
      <h2 className={styles.name}>{props.name}</h2>
      <div className={styles.info}>{props.bio}</div>
      <div className={styles.info}>{props.phone}</div>
      <div className={styles.info}>{props.email}</div>
      <div className={styles.links}>
        <a
          href={props.githubUrl}
          target='blank'
          resource='noreferer'
          className={
            props.theme === 'male' ? styles.linkButtonMale : styles.linkButton
          }
        >
          <FaGithub className={styles.icon} />
          GitHub
        </a>
        <a
          href={props.linkedinUrl}
          target='blank'
          resource='noreferer'
          className={
            props.theme === 'male' ? styles.linkButtonMale : styles.linkButton
          }
        >
          <FaLinkedin className={styles.icon} />
          linkedin
        </a>
        <a
          href={props.instagramUrl}
          target='blank'
          resource='noreferer'
          className={
            props.theme === 'male' ? styles.linkButtonMale : styles.linkButton
          }
        >
          <FaInstagram />
          instagram
        </a>
      </div>
    </div>
  );
};

export default Profile;

// avatar='https://randomuser.me/api/portraits/women/44.jpg'
//           name='Anna Carolina Dias'
//           bio='Desenvolvedora FullStack'
//           phone='+5511987654321'
//           email='ana.carol.dias@email.com'
//           githubUrl='https://github.com/'
//           linkedinUrl='https://www.linkedin.com/feed/'
//           instagramUrl='https://www.instagram.com/'

//import { BsInstagram } from "react-icons/bs";
//<BsInstagram />

// import { FaLinkedin } from "react-icons/fa";
// <FaLinkedin />

// import { FaGithub } from "react-icons/fa";
// <FaGithub />
