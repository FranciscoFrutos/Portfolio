import React, {useState} from "react";
import { personalInfo, education, experience } from "../data/info";
import { Link } from "react-router-dom";
import DescriptionLayout from "../layout/DescriptionLayout";
import Header from "../components/Header";
import ExperienceCard from "../components/ExperienceCard";
import EducationCard from "../components/EducationCard";
import ProjectsCard from "../components/ProjectsCard";
import Footer from "../components/Footer";
import ColumnLayout from "../layout/ColumnLayout";
import InfoLayout from "../layout/InfoLayout";
import ProfileBubble from "../components/ProfileBubble";
import TechStack from "../components/TechStack";
import Layout from "../layout/Layout";

export default function Home() {

  const [hoveredTech, setHoveredTech] = useState([]);

  return (
    <Layout>
      <InfoLayout>

        <ProfileBubble personalInfo={personalInfo} />
        <TechStack highlighted={hoveredTech} />

      </InfoLayout>

      <DescriptionLayout>

        <Header personalInfo={personalInfo} />
        <ColumnLayout numColumns={2}>
          <ExperienceCard experience={experience} />
          <EducationCard education={education} />
        </ColumnLayout>

        <ColumnLayout>
          <ProjectsCard onHover={(stack) => setHoveredTech(stack )} onLeave={() => setHoveredTech([])} />
        </ColumnLayout>

        <Footer />
      </DescriptionLayout>

    </Layout>);
}
