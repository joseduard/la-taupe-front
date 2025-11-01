import React from 'react';
import Header from '../components/Header';
import MainToolbar from '../components/MainToolbar';

import Divider from '@material-ui/core/Divider';
import { SvgIcon } from '@material-ui/core';
import LocalCafeIcon from '@material-ui/icons/LocalCafe';
import CodeIcon from '@material-ui/icons/Code';
import NightsStayIcon from '@material-ui/icons/NightsStay';
import DataUsageIcon from '@material-ui/icons/DataUsage';
import BuildIcon from '@material-ui/icons/Build';
import DeviceHubIcon from '@material-ui/icons/DeviceHub';
import ShareIcon from '@material-ui/icons/Share';
import Fade from 'react-reveal/Fade';
import Flip from 'react-reveal/Flip';

import Dylan from '../assets/Dylan.jpg';
import Eduardo from '../assets/Eduardo.jpg';
import Jonathan from '../assets/Jonathan.jpg';
import Malo from '../assets/Malo.jpg';
import Pierre_yves from '../assets/Pierre_yves.jpg';

const AboutUs = () => {
  return (
    <div className="AboutUs">
      <Header />
      <Fade bottom>
        <div className="EstablishmentPage__title">
          <Flip top cascade>
            A propos de nous
          </Flip>
        </div>
      </Fade>
      <div className="AboutUs__history">
        <h2 className="AboutUs__history--title">Histoire</h2>
        <p className="AboutUs__history--description">
          Nous sommes l'équipe de La Taupe, en constante évolution et toujours
          en quête d'amélioration. Nous sommes cinq développeurs Web Javascript,
          PHP et full stack, spécialisés en React. Notre équipe s'est constituée
          durant notre formation. Nous partageons le même objectif commun, celui
          de développer une application plaisante et qui nous semble utile. Ceci
          était notre projet final post-spécialisation en React.
        </p>
      </div>

      <div className="AboutUs__team">
        <h2 className="AboutUs__team--title">La Team</h2>
        <div className="AboutUs__team--container">
          <div className="AboutUs__team--member">
            <h3>Dylan</h3>
            <img className="AboutUs__team--picture" src={Dylan} alt="" />
            <h4>Scrum Master &amp; Lead Dev Back</h4>
            <SvgIcon component={DataUsageIcon} />
          </div>
          <div className="AboutUs__team--member">
            <h3>Eduardo</h3>
            <img className="AboutUs__team--picture" src={Eduardo} alt="" />
            <h4>Product Owner</h4>
            <SvgIcon component={DeviceHubIcon} />
          </div>
          <div className="AboutUs__team--member">
            <h3>Jonathan</h3>
            <img className="AboutUs__team--picture" src={Jonathan} alt="" />
            <h4>Lead Dev Front</h4>
            <SvgIcon component={BuildIcon} />
          </div>
          <div className="AboutUs__team--member">
            <h3>Malo</h3>
            <img className="AboutUs__team--picture" src={Malo} alt="" />
            <h4>Git Master</h4>
            <SvgIcon component={ShareIcon} />
          </div>
          <div className="AboutUs__team--member">
            <h3>Pierre-Yves</h3>
            <img className="AboutUs__team--picture" src={Pierre_yves} alt="" />
            <h4>Git Master</h4>
            <SvgIcon component={ShareIcon} />
          </div>
        </div>
      </div>

      <div className="AboutUs__project">
        <h2 className="AboutUs__project--title">A propos de La Taupe</h2>
        <p className="AboutUs__project--description">
          Vous est-il déjà arrivé d’être entre amis, de vouloir regarder un
          match de football, assister à un concert ou encore aller à un Karaoké
          qui se déroule ce jour là et de ne pas connaître le lieu ?
        </p>
        <p>
          Avez-vous déja rencontré le désagrément de vouloir vous poser en
          terrasse pour déguster une bière ou apprécier un cocktail et de ne pas
          trouver de places disponibles ?
        </p>
        <p>
          Si c'est le cas, La Taupe a été créée pour vous. C'est une application
          qui vous donne accès aux informations sur les places disponibles et
          sur toutes sorte d'évènements à proximité de votre position et le tout
          en temps réel.
        </p>
      </div>

      <Divider variant="middle" />
      <div className="AboutUs__data">
        <div className="AboutUs__data--item">
          <SvgIcon component={LocalCafeIcon} />
          <div>505 Tasses de café </div>
        </div>
        <div className="AboutUs__data--item">
          <SvgIcon component={CodeIcon} />
          <div>53,453 lignes de code</div>
        </div>
        <div className="AboutUs__data--item">
          <SvgIcon component={NightsStayIcon} />
          <div>Des nuits de travail</div>
        </div>
      </div>
      <MainToolbar />
    </div>
  );
};

export default AboutUs;
