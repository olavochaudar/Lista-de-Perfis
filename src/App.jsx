import React from 'react';
import Header from './components/Header';

import './global.css';
import Footer from './components/Footer';
import Profile from './components/Profile';

const App = () => {
  return (
    <div>
      <Header />
      <div className='app'>
        <Profile
          avatar='https://randomuser.me/api/portraits/women/44.jpg'
          name='Anna Carolina Dias'
          bio='Desenvolvedora FullStack'
          phone='+5511987654321'
          email='ana.carol.dias@email.com'
          githubUrl='https://github.com/'
          linkedinUrl='https://www.linkedin.com/feed/'
          instagramUrl='https://www.instagram.com/'
        />
        <Profile
          avatar='https://randomuser.me/api/portraits/men/32.jpg'
          name='João Paulo Souza'
          bio='Engenheiro Backend'
          phone='+551198272625'
          email='joao.souza.paulo@email.com'
          githubUrl='https://github.com/'
          linkedinUrl='https://www.linkedin.com/feed/'
          instagramUrl='https://www.instagram.com/'
          theme='male'
        />
        <Profile
          avatar='https://randomuser.me/api/portraits/women/3.jpg'
          name='Caroline '
          bio='Desenvolvedora Front-end'
          phone='+5511990808765'
          email='caroline@email.com'
          githubUrl='https://github.com/'
          linkedinUrl='https://www.linkedin.com/feed/'
          instagramUrl='https://www.instagram.com/'
        />
        <Profile
          avatar='https://randomuser.me/api/portraits/men/65.jpg'
          name='Carlos Andrade'
          bio='Desenvolvedor FullStack'
          phone='+551154353535'
          email='carlosandrade@email.com'
          githubUrl='https://github.com/'
          linkedinUrl='https://www.linkedin.com/feed/'
          instagramUrl='https://www.instagram.com/'
          theme='male'
        />
        <Profile
          avatar='https://randomuser.me/api/portraits/men/25.jpg'
          name='Neymar'
          bio='Arquiteto FullSatck'
          phone='+5512996599321'
          email='neymararquiteto@email.com'
          githubUrl='https://github.com/'
          linkedinUrl='https://www.linkedin.com/feed/'
          instagramUrl='https://www.instagram.com/'
          theme='male'
        />
        <Profile
          avatar='https://randomuser.me/api/portraits/women/85.jpg'
          name='Maria '
          bio='Desingn Figma'
          phone='+551199876543'
          email='mariafigma@email.com'
          githubUrl='https://github.com/'
          linkedinUrl='https://www.linkedin.com/feed/'
          instagramUrl='https://www.instagram.com/'
        />
      </div>

      <Footer />
    </div>
  );
};

export default App;

//import { BsInstagram } from "react-icons/bs";
//<BsInstagram />

// import { FaLinkedin } from "react-icons/fa";
// <FaLinkedin />

// import { FaGithub } from "react-icons/fa";
// <FaGithub />
