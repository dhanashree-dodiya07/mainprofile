// Official, full-colour technology logos from Devicon (https://devicon.dev, MIT licence).
// Vite turns each import into a hashed asset URL, so only the logos used here ship.
import html5 from 'devicon/icons/html5/html5-original.svg';
import css3 from 'devicon/icons/css3/css3-original.svg';
import bootstrap from 'devicon/icons/bootstrap/bootstrap-original.svg';
import react from 'devicon/icons/react/react-original.svg';
import nextjs from 'devicon/icons/nextjs/nextjs-original.svg';
import angular from 'devicon/icons/angular/angular-original.svg';
import nodejs from 'devicon/icons/nodejs/nodejs-original.svg';
import express from 'devicon/icons/express/express-original.svg';
import php from 'devicon/icons/php/php-original.svg';
import mysql from 'devicon/icons/mysql/mysql-original.svg';
import mongodb from 'devicon/icons/mongodb/mongodb-original.svg';
import c from 'devicon/icons/c/c-original.svg';
import java from 'devicon/icons/java/java-original.svg';
import javascript from 'devicon/icons/javascript/javascript-original.svg';
import typescript from 'devicon/icons/typescript/typescript-original.svg';
import python from 'devicon/icons/python/python-original.svg';
import scikitlearn from 'devicon/icons/scikitlearn/scikitlearn-original.svg';
import pandas from 'devicon/icons/pandas/pandas-original.svg';
import numpy from 'devicon/icons/numpy/numpy-original.svg';
import tailwindcss from 'devicon/icons/tailwindcss/tailwindcss-original.svg';
import vite from 'devicon/icons/vitejs/vitejs-original.svg';
import flask from 'devicon/icons/flask/flask-original.svg';
import fastapi from 'devicon/icons/fastapi/fastapi-original.svg';
import pytorch from 'devicon/icons/pytorch/pytorch-original.svg';
import supabase from 'devicon/icons/supabase/supabase-original.svg';
import github from 'devicon/icons/github/github-original.svg';

/** Skill name (as written in content.ts) → logo URL. Skills without a brand logo fall back to an icon. */
export const SKILL_LOGOS: Record<string, string> = {
  HTML5: html5,
  CSS3: css3,
  Bootstrap: bootstrap,
  'React.js': react,
  'Next.js': nextjs,
  Angular: angular,
  'Node.js': nodejs,
  'Express.js': express,
  'PHP (Basic)': php,
  MySQL: mysql,
  MongoDB: mongodb,
  C: c,
  Java: java,
  JavaScript: javascript,
  TypeScript: typescript,
  Python: python,
  'Scikit-learn': scikitlearn,
  Pandas: pandas,
  NumPy: numpy,
  'Tailwind CSS': tailwindcss,
  Vite: vite,
  Flask: flask,
  FastAPI: fastapi,
  PyTorch: pytorch,
  Supabase: supabase,
  GitHub: github,
};
