import React, { Component } from 'react';

const descriptions = {
  languages: "Core languages and frameworks: Java, Python, C#, TypeScript, HTML, and JavaScript. Experienced shipping frontend features with Vue.js and integrating backend APIs in enterprise environments.",
  cloud: "Hands-on delivery with AWS services including EC2, S3, SQS, load balancers, and autoscaling. Comfortable using Docker and Git-based development workflows.",
  data: "Strong SQL and data-debugging capability used to investigate production issues, optimise performance, and maintain data consistency across integrated systems.",
  enterprise: "Enterprise platform exposure includes Cherwell, Ivanti, ServiceNow, HALO ITSM, 3E, Intapp, Power BI, and Power Platform automation.",
  agile: "Work style grounded in Scrum, CI/CD, Jira, Azure DevOps Boards, and collaborative code reviews to maintain delivery speed and engineering quality."
};

export default class Skills extends Component {
  constructor(props) {
    super(props);
    this.buttonRefs = {};
    this.state = {
      skillSelected: "languages",
      activeClass: "text-ironmanred",
      otherClass: "stroke text-transparent hover:text-black"
    }
  }

  handleClick = (i) => {
    this.setState({ skillSelected: i });

    const selectedButton = this.buttonRefs[i];
    if (selectedButton) {
      selectedButton.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center'
      });
    }
  };

  render() {
    const skills = [{ "key": "languages", "text": "LANGUAGES" }, { "key": "cloud", "text": "CLOUD & DEVOPS" }, { "key": "data", "text": "SQL & DATA" }, { "key": "enterprise", "text": "ENTERPRISE" }, {"key": "agile", "text": "AGILE DELIVERY"}];
    return (
      <div id="skills" className="Skills w-full lg:mt-44 pt-12">
        <h1 className="text-5xl lg:text-6xl text-black pb-5 border-b-2 border-customgray 2xl:mx-80 xl:mx-60 md:mx-40 mx-10 font-formula">SKILLS & TOOLS</h1>

        <div className="scrollbarhide w-full md:mt-6 xl:mt-8 mb-4 flex flex-nowrap overflow-x-auto pt-8 overflow-y-hidden">
          {skills.map((skill) => {
            return <button type="button" ref={(button) => { this.buttonRefs[skill.key] = button; }} className={"shrink-0 whitespace-nowrap middle:lg:mx-10 middle:mx-4 first:2xl:ml-80 first:xl:ml-60 first:lg:ml-40 first:md:ml-40 first:ml-10 first:lg:mr-10 first:mr-4 last:after:2xl:mr-80 last:after:xl:mr-60 last:after:lg:mr-40 last:after:md:mr-40 last:after:mr-10 last:after:w-px last:lg:ml-10 last:ml-4 text-7xl md:text-8xl xl:text-9xl font-formula " + (this.state.skillSelected === skill.key ? this.state.activeClass : this.state.otherClass)} onClick={() => this.handleClick(skill.key)}>{skill.text}</button>})
          }
        </div>

        <div className="2xl:mx-80 xl:mx-60 md:mx-40 mx-10 pt-5 border-t-2 h-120 border-customgray">
          
          <h3 className="text-xl md:text-2xl mt-5 font-tt-demibold">{descriptions[this.state.skillSelected]}</h3>
        </div>
      </div>
    );
  }
};