import React from 'react';
import { LayoutGroup } from "framer-motion";
import Navbar from '../Navbar/Navbar';
import Hero from '../Hero/Hero';
import About from '../About/About';
import Skills from '../Skills/Skills';
import Education from '../Education/Education';
import BankingCareer from '../BankingCareer/BankingCareer';
import Stats from '../Stats/Stats';
import Projects from '../Projects/Projects';
import Contact from '../Contact/Contact';
import Footer from '../Footer/Footer';
import AboutTimelineWithGlow from '../About/AboutTimelineWithGlow';

const Home = () => {
    return (
        <div>
            <Navbar />
            <Hero />
            <Stats></Stats>
            <AboutTimelineWithGlow/> 
            <Skills></Skills>
            <Projects></Projects>          
            <Education></Education>
            <BankingCareer></BankingCareer>                     
            <Contact></Contact>
            <Footer></Footer>
        </div>
    );
};

export default Home;