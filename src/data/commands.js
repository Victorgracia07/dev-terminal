
export const commands = {
  help: `AVAILABLE COMMANDS

about       Learn about me
skills      Explore my technical skills
projects    View my projects
contact     Get my contact information
github      Open my GitHub profile
date        Show current date
clear       Clear the terminal`,

  about: `HELLO! I'M VICTOR FRANCISCO GRACIA.

I'm a Computer Science Engineering student
and Full-Stack Developer interested in building
useful and modern digital solutions.

I enjoy learning new technologies and
working on creative projects.`,

  skills: `TECHNICAL SKILLS

Frontend:
- React
- JavaScript
- HTML5
- CSS3

Programming:
- Python
- Java

Tools:
- Git
- GitHub

Currently improving my Full-Stack skills.`,

  projects: `MY PROJECTS

01. Kinkita Store Management System
    Store management web application.

02. DEV TERMINAL
    Interactive developer terminal.

More projects coming soon!`,

  contact: `LET'S CONNECT!

GitHub:
github.com/Victorgracia07

LinkedIn:
linkedin.com/in/victor-francisco-gracia-417200428`,

  date: () => new Date().toLocaleString("en-US"),
};
