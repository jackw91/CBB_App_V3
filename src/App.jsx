import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

/* ============================= PROGRAM DATA ============================= */
const PROGRAM_DATA = JSON.parse(`{"trainingMaxes":{"maxes":{"squat":100,"bench":100,"deadlift":100},"round_to":5},"phases":{"Weeks 1-4":{"1":{"1":[{"exercise":"Competition Squat","sets":4,"reps":7,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.67,"lift":"squat"},{"exercise":"Competition Pause Bench","sets":4,"reps":7,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.67,"lift":"bench"},{"exercise":"Barbell Overhead Press","sets":3,"reps":8,"tempo":"1.0.1","rest":120,"type":"rpe","label":"7RPE"},{"exercise":"Bent Over Row","sets":3,"reps":12,"tempo":"1.0.1","rest":90,"type":"rpe","label":"7RPE"},{"exercise":"GHR Back Extensions","sets":4,"reps":12,"tempo":"1.0.1","rest":60,"type":"rpe","label":"8RPE"}],"2":[{"exercise":"Competition Deadlift","sets":4,"reps":7,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.67,"lift":"deadlift"},{"exercise":"3ct Pause Bench","sets":3,"reps":5,"tempo":"1.3.1","rest":180,"type":"pct","pct":0.6,"lift":"bench"},{"exercise":"SSB or High Bar Pause Squat","sets":3,"reps":5,"tempo":"1.2.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Wide Grip Seated Row","sets":5,"reps":8,"tempo":"1.1.1","rest":90,"type":"rpe","label":"8RPE"}],"3":[{"exercise":"Pin Squat","sets":3,"reps":6,"tempo":"1.1.1","rest":120,"type":"pct","pct":0.65,"lift":"squat"},{"exercise":"2 Board Press","sets":3,"reps":6,"tempo":"1.0.1","rest":60,"type":"rpe","label":"8RPE"},{"exercise":"1-Arm DB Rows","sets":5,"reps":10,"tempo":"1.0.1","rest":90,"type":"rpe","label":"7.5RPE"},{"exercise":"Birddogs","sets":3,"reps":6,"tempo":"1.1.1","rest":90,"type":"rpe","label":"7RPE"}],"4":[{"exercise":"Pause Deadlift","sets":3,"reps":6,"tempo":"x","rest":120,"type":"pct","pct":0.63,"lift":"deadlift"},{"exercise":"Touch and Go Bench","sets":4,"reps":10,"tempo":"1.0.1","rest":120,"type":"pct","pct":0.63,"lift":"bench"},{"exercise":"Stiff-Legged Deadlift","sets":3,"reps":8,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.4,"lift":"deadlift"},{"exercise":"Vertical Pull of choice","sets":4,"reps":10,"tempo":"1.0.1","rest":90,"type":"rpe","label":"8RPE"},{"exercise":"Tricep movement of choice","sets":4,"reps":10,"tempo":"1.0.1","rest":90,"type":"rpe","label":"8RPE"}]},"2":{"1":[{"exercise":"Competition Squat","sets":4,"reps":6,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.7,"lift":"squat"},{"exercise":"Competition Pause Bench","sets":4,"reps":6,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.7,"lift":"bench"},{"exercise":"Barbell Overhead Press","sets":3,"reps":8,"tempo":"1.0.1","rest":120,"type":"rpe","label":"7RPE"},{"exercise":"Bent Over Row","sets":3,"reps":12,"tempo":"1.0.1","rest":90,"type":"rpe","label":"7RPE"},{"exercise":"GHR Back Extensions","sets":4,"reps":12,"tempo":"1.0.1","rest":60,"type":"rpe","label":"8RPE"}],"2":[{"exercise":"Competition Deadlift","sets":4,"reps":6,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.7,"lift":"deadlift"},{"exercise":"3ct Pause Bench","sets":3,"reps":6,"tempo":"1.3.1","rest":180,"type":"pct","pct":0.6,"lift":"bench"},{"exercise":"SSB or High Bar Pause Squat","sets":3,"reps":6,"tempo":"1.2.1","rest":45,"type":"rpe","label":"8RPE"},{"exercise":"Wide Grip Seated Row","sets":5,"reps":8,"tempo":"1.1.1","rest":90,"type":"rpe","label":"8RPE"}],"3":[{"exercise":"Pin Squat","sets":3,"reps":5,"tempo":"1.1.1","rest":120,"type":"pct","pct":0.7,"lift":"squat"},{"exercise":"2 Board Press","sets":3,"reps":5,"tempo":"1.0.1","rest":60,"type":"rpe","label":"8RPE"},{"exercise":"1-Arm DB Rows","sets":5,"reps":10,"tempo":"1.0.1","rest":90,"type":"rpe","label":"7.5RPE"},{"exercise":"Birddogs","sets":3,"reps":6,"tempo":"1.1.1","rest":90,"type":"rpe","label":"7RPE"}],"4":[{"exercise":"Pause Deadlift","sets":3,"reps":5,"tempo":"x","rest":120,"type":"pct","pct":0.65,"lift":"deadlift"},{"exercise":"Touch and Go Bench","sets":4,"reps":10,"tempo":"1.0.1","rest":120,"type":"pct","pct":0.65,"lift":"bench"},{"exercise":"Stiff-Legged Deadlift","sets":3,"reps":8,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.43,"lift":"deadlift"},{"exercise":"Vertical Pull of choice","sets":4,"reps":10,"tempo":"1.0.1","rest":90,"type":"rpe","label":"8RPE"},{"exercise":"Tricep movement of choice","sets":4,"reps":10,"tempo":"1.1.1","rest":90,"type":"rpe","label":"8RPE"}]},"3":{"1":[{"exercise":"Competition Squat","sets":4,"reps":6,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.73,"lift":"squat"},{"exercise":"Competition Pause Bench","sets":4,"reps":6,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.73,"lift":"bench"},{"exercise":"Barbell Overhead Press","sets":3,"reps":7,"tempo":"1.0.1","rest":120,"type":"rpe","label":"7RPE"},{"exercise":"Bent Over Row","sets":3,"reps":8,"tempo":"1.0.1","rest":90,"type":"rpe","label":"7RPE"},{"exercise":"GHR Back Extensions","sets":5,"reps":10,"tempo":"1.0.1","rest":60,"type":"rpe","label":"8RPE"}],"2":[{"exercise":"Competition Deadlift","sets":4,"reps":6,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.73,"lift":"deadlift"},{"exercise":"3ct Pause Bench","sets":3,"reps":4,"tempo":"1.3.1","rest":180,"type":"pct","pct":0.65,"lift":"bench"},{"exercise":"SSB or High Bar Pause Squat","sets":3,"reps":4,"tempo":"1.2.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Wide Grip Seated Row","sets":5,"reps":8,"tempo":"1.1.1","rest":90,"type":"rpe","label":"8RPE"}],"3":[{"exercise":"Pin Squat","sets":3,"reps":6,"tempo":"1.1.1","rest":120,"type":"pct","pct":0.68,"lift":"squat"},{"exercise":"2 Board Press","sets":3,"reps":4,"tempo":"1.0.1","rest":60,"type":"rpe","label":"8RPE"},{"exercise":"1-Arm DB Rows","sets":5,"reps":8,"tempo":"1.0.1","rest":90,"type":"rpe","label":"7.5RPE"},{"exercise":"Birddogs","sets":3,"reps":8,"tempo":"1.1.1","rest":90,"type":"rpe","label":"7RPE"}],"4":[{"exercise":"Pause Deadlift","sets":3,"reps":6,"tempo":"x","rest":120,"type":"pct","pct":0.68,"lift":"deadlift"},{"exercise":"Touch and Go Bench","sets":4,"reps":10,"tempo":"1.0.1","rest":120,"type":"pct","pct":0.68,"lift":"bench"},{"exercise":"Stiff-Legged Deadlift","sets":3,"reps":6,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.45,"lift":"deadlift"},{"exercise":"Vertical Pull of choice","sets":4,"reps":8,"tempo":"1.0.1","rest":90,"type":"rpe","label":"8RPE"},{"exercise":"Tricep movement of choice","sets":4,"reps":8,"tempo":"1.0.1","rest":90,"type":"rpe","label":"8RPE"}]},"4":{"1":[{"exercise":"Competition Squat","sets":5,"reps":5,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.75,"lift":"squat"},{"exercise":"Competition Pause Bench","sets":5,"reps":5,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.75,"lift":"bench"},{"exercise":"Barbell Overhead Press","sets":3,"reps":7,"tempo":"1.0.1","rest":120,"type":"rpe","label":"7RPE"},{"exercise":"Bent Over Row","sets":3,"reps":8,"tempo":"1.0.1","rest":90,"type":"rpe","label":"7RPE"},{"exercise":"GHR Back Extensions","sets":5,"reps":10,"tempo":"1.0.1","rest":60,"type":"rpe","label":"8RPE"}],"2":[{"exercise":"Competition Deadlift","sets":5,"reps":5,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.75,"lift":"deadlift"},{"exercise":"3ct Pause Bench","sets":3,"reps":3,"tempo":"1.3.1","rest":180,"type":"pct","pct":0.7,"lift":"bench"},{"exercise":"SSB or High Bar Pause Squat","sets":3,"reps":5,"tempo":"1.2.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Wide Grip Seated Row","sets":4,"reps":8,"tempo":"1.1.1","rest":90,"type":"rpe","label":"8RPE"}],"3":[{"exercise":"Pin Squat","sets":3,"reps":5,"tempo":"1.1.1","rest":120,"type":"pct","pct":0.73,"lift":"squat"},{"exercise":"2 Board Press","sets":3,"reps":6,"tempo":"1.0.1","rest":60,"type":"rpe","label":"8RPE"},{"exercise":"1-Arm DB Rows","sets":5,"reps":8,"tempo":"1.0.1","rest":90,"type":"rpe","label":"7.5RPE"},{"exercise":"Birddogs","sets":4,"reps":8,"tempo":"1.1.1","rest":90,"type":"rpe","label":"7RPE"}],"4":[{"exercise":"Pause Deadlift","sets":3,"reps":5,"tempo":"x","rest":120,"type":"pct","pct":0.73,"lift":"deadlift"},{"exercise":"Touch and Go Bench","sets":4,"reps":8,"tempo":"1.0.1","rest":120,"type":"pct","pct":0.7,"lift":"bench"},{"exercise":"Stiff-Legged Deadlift","sets":3,"reps":6,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.48,"lift":"deadlift"},{"exercise":"Vertical Pull of choice","sets":4,"reps":8,"tempo":"1.0.1","rest":90,"type":"rpe","label":"8RPE"},{"exercise":"Tricep movement of choice","sets":4,"reps":8,"tempo":"1.0.1","rest":90,"type":"rpe","label":"8RPE"}]}},"Weeks 5-8":{"8":{"1":[{"exercise":"Competition Squat","sets":4,"reps":3,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.85,"lift":"squat"},{"exercise":"Competition Squat","sets":3,"reps":4,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.75,"lift":"squat"},{"exercise":"Competition Pause Bench","sets":5,"reps":3,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.85,"lift":"bench"},{"exercise":"Competition Pause Bench","sets":3,"reps":4,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.75,"lift":"bench"},{"exercise":"Stiff-Legged Deadlift","sets":4,"reps":7,"tempo":"1.0.1","rest":90,"type":"rpe","label":"8RPE"},{"exercise":"Side Planks","sets":4,"reps":"x","tempo":"x","rest":60,"type":"text","label":"45s"}],"2":[{"exercise":"Competition Deadlift","sets":4,"reps":3,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.85,"lift":"deadlift"},{"exercise":"Competition Deadlift","sets":3,"reps":4,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.75,"lift":"deadlift"},{"exercise":"2ct Pause Bench","sets":4,"reps":4,"tempo":"1.2.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Competition Squat","sets":2,"reps":4,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.74,"lift":"squat"},{"exercise":"Wide Grip Seated Row","sets":4,"reps":8,"tempo":"1.0.1","rest":60,"type":"rpe","label":"8RPE"}],"3":[{"exercise":"Pause Squat","sets":4,"reps":2,"tempo":"1.1.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Competition Pause Bench","sets":6,"reps":5,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.68,"lift":"bench"},{"exercise":"Feet Up Bench","sets":4,"reps":4,"tempo":"1.1.1","rest":120,"type":"rpe","label":"8RPE"},{"exercise":"Competition Deadlift","sets":2,"reps":4,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.74,"lift":"deadlift"},{"exercise":"Vertical Pull of choice","sets":4,"reps":8,"tempo":"1.0.1","rest":90,"type":"rpe","label":"8RPE"}],"4":[{"exercise":"Pause Deadlift","sets":4,"reps":2,"tempo":"x","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Touch and Go Bench","sets":4,"reps":5,"tempo":"1.0.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Close Grip Incline Press","sets":4,"reps":10,"tempo":"1.0.1","rest":120,"type":"rpe","label":"7.5RPE"},{"exercise":"1-Arm DB Rows","sets":6,"reps":8,"tempo":"1.0.1","rest":60,"type":"rpe","label":"8RPE"}]},"5":{"1":[{"exercise":"Competition Squat","sets":3,"reps":3,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.8,"lift":"squat"},{"exercise":"Competition Squat","sets":2,"reps":5,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.68,"lift":"squat"},{"exercise":"Competition Pause Bench","sets":4,"reps":3,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.8,"lift":"bench"},{"exercise":"Competition Pause Bench","sets":2,"reps":5,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.68,"lift":"bench"},{"exercise":"Stiff-Legged Deadlift","sets":4,"reps":9,"tempo":"1.0.1","rest":90,"type":"rpe","label":"8RPE"},{"exercise":"Side Planks","sets":3,"reps":"x","tempo":"x","rest":60,"type":"text","label":"30s"}],"2":[{"exercise":"Competition Deadlift","sets":3,"reps":3,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.8,"lift":"deadlift"},{"exercise":"Competition Deadlift","sets":2,"reps":5,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.68,"lift":"deadlift"},{"exercise":"2ct Pause Bench","sets":3,"reps":4,"tempo":"1.2.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Competition Squat","sets":2,"reps":5,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.65,"lift":"squat"},{"exercise":"Wide Grip Seated Row","sets":4,"reps":10,"tempo":"1.0.1","rest":60,"type":"rpe","label":"8RPE"}],"3":[{"exercise":"Pause Squat","sets":4,"reps":4,"tempo":"1.1.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Competition Pause Bench","sets":6,"reps":5,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.7,"lift":"bench"},{"exercise":"Feet Up Bench","sets":4,"reps":5,"tempo":"1.1.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Competition Deadlift","sets":2,"reps":5,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.65,"lift":"deadlift"},{"exercise":"Vertical Pull of choice","sets":4,"reps":10,"tempo":"1.0.1","rest":90,"type":"rpe","label":"8RPE"}],"4":[{"exercise":"Pause Deadlift","sets":4,"reps":4,"tempo":"x","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Touch and Go Bench","sets":3,"reps":6,"tempo":"1.0.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Close Grip Incline Press","sets":4,"reps":8,"tempo":"1.0.1","rest":120,"type":"rpe","label":"7RPE"},{"exercise":"1-Arm DB Rows","sets":6,"reps":10,"tempo":"1.0.1","rest":60,"type":"rpe","label":"8RPE"}]},"6":{"1":[{"exercise":"Competition Squat","sets":4,"reps":3,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.82,"lift":"squat"},{"exercise":"Competition Squat","sets":2,"reps":5,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.7,"lift":"squat"},{"exercise":"Competition Pause Bench","sets":5,"reps":3,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.82,"lift":"bench"},{"exercise":"Competition Pause Bench","sets":3,"reps":5,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.7,"lift":"bench"},{"exercise":"Stiff-Legged Deadlift","sets":4,"reps":8,"tempo":"1.0.1","rest":90,"type":"rpe","label":"8RPE"},{"exercise":"Side Planks","sets":4,"reps":"x","tempo":"x","rest":60,"type":"text","label":"30s"}],"2":[{"exercise":"Competition Deadlift","sets":4,"reps":3,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.82,"lift":"deadlift"},{"exercise":"Competition Deadlift","sets":2,"reps":5,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.7,"lift":"deadlift"},{"exercise":"2ct Pause Bench","sets":4,"reps":3,"tempo":"1.2.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Competition Squat","sets":3,"reps":5,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.68,"lift":"squat"},{"exercise":"Wide Grip Seated Row","sets":4,"reps":10,"tempo":"1.0.1","rest":60,"type":"rpe","label":"8RPE"}],"3":[{"exercise":"Pause Squat","sets":5,"reps":3,"tempo":"1.1.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Competition Pause Bench","sets":6,"reps":4,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.73,"lift":"bench"},{"exercise":"Feet Up Bench","sets":3,"reps":4,"tempo":"1.1.1","rest":120,"type":"rpe","label":"8RPE"},{"exercise":"Competition Deadlift","sets":3,"reps":5,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.68,"lift":"deadlift"},{"exercise":"Vertical Pull of choice","sets":4,"reps":10,"tempo":"1.0.1","rest":90,"type":"rpe","label":"8RPE"}],"4":[{"exercise":"Pause Deadlift","sets":5,"reps":3,"tempo":"x","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Touch and Go Bench","sets":3,"reps":12,"tempo":"1.0.1","rest":180,"type":"rpe","label":"10RPE"},{"exercise":"Close Grip Incline Press","sets":4,"reps":7,"tempo":"1.0.1","rest":120,"type":"rpe","label":"7.5RPE"},{"exercise":"1-Arm DB Rows","sets":6,"reps":10,"tempo":"1.0.1","rest":60,"type":"rpe","label":"8RPE"}]},"7":{"1":[{"exercise":"Competition Squat","sets":5,"reps":2,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.86,"lift":"squat"},{"exercise":"Competition Squat","sets":2,"reps":4,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.72,"lift":"squat"},{"exercise":"Competition Pause Bench","sets":5,"reps":2,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.86,"lift":"bench"},{"exercise":"Competition Pause Bench","sets":2,"reps":4,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.72,"lift":"bench"},{"exercise":"Stiff-Legged Deadlift","sets":4,"reps":8,"tempo":"1.0.1","rest":90,"type":"rpe","label":"8RPE"},{"exercise":"Side Planks","sets":4,"reps":"x","tempo":"x","rest":60,"type":"text","label":"45s"}],"2":[{"exercise":"Competition Deadlift","sets":5,"reps":2,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.86,"lift":"deadlift"},{"exercise":"Competition Deadlift","sets":2,"reps":4,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.72,"lift":"deadlift"},{"exercise":"2ct Pause Bench","sets":3,"reps":3,"tempo":"1.2.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Competition Squat","sets":2,"reps":5,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.71,"lift":"squat"},{"exercise":"Wide Grip Seated Row","sets":4,"reps":8,"tempo":"1.0.1","rest":60,"type":"rpe","label":"8RPE"}],"3":[{"exercise":"Pause Squat","sets":4,"reps":5,"tempo":"1.1.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Competition Pause Bench","sets":6,"reps":3,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.75,"lift":"bench"},{"exercise":"Feet Up Bench","sets":4,"reps":3,"tempo":"1.1.1","rest":120,"type":"rpe","label":"8RPE"},{"exercise":"Competition Deadlift","sets":2,"reps":5,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.71,"lift":"deadlift"},{"exercise":"Vertical Pull of choice","sets":4,"reps":8,"tempo":"1.0.1","rest":90,"type":"rpe","label":"8RPE"}],"4":[{"exercise":"Pause Deadlift","sets":4,"reps":5,"tempo":"x","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Touch and Go Bench","sets":4,"reps":7,"tempo":"1.0.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Close Grip Incline Press","sets":5,"reps":6,"tempo":"1.0.1","rest":120,"type":"rpe","label":"7RPE"},{"exercise":"1-Arm DB Rows","sets":6,"reps":8,"tempo":"1.0.1","rest":60,"type":"rpe","label":"8RPE"}]}},
"Weeks 9-11":{"9":{"1":[{"exercise":"Competition Squat","sets":5,"reps":4,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.82,"lift":"squat"},{"exercise":"Competition Squat","sets":2,"reps":4,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.71,"lift":"squat"},{"exercise":"Competition Pause Bench","sets":6,"reps":4,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.82,"lift":"bench"},{"exercise":"Competition Pause Bench","sets":2,"reps":4,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.71,"lift":"bench"},{"exercise":"Bent Over Row","sets":4,"reps":8,"tempo":"1.0.1","rest":90,"type":"rpe","label":"8RPE"},{"exercise":"Rolling Planks","sets":3,"reps":20,"tempo":"x","rest":60,"type":"rpe","label":"7RPE"}],"2":[{"exercise":"Competition Deadlift","sets":4,"reps":4,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.82,"lift":"deadlift"},{"exercise":"Competition Deadlift","sets":2,"reps":4,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.71,"lift":"deadlift"},{"exercise":"Pin Press","sets":4,"reps":4,"tempo":"1.1.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Competition Squat","sets":3,"reps":5,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.68,"lift":"squat"},{"exercise":"Wide Grip Seated Row","sets":4,"reps":8,"tempo":"1.0.1","rest":60,"type":"rpe","label":"8RPE"}],"3":[{"exercise":"Pause Squat","sets":1,"reps":4,"tempo":"1.2.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Pause Squat","sets":2,"reps":4,"tempo":"1.2.1","rest":180,"type":"load_drop","label":"5% Load Drop"},{"exercise":"Competition Pause Bench","sets":6,"reps":5,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.72,"lift":"bench"},{"exercise":"Close Grip Bench","sets":3,"reps":4,"tempo":"1.1.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Competition Deadlift","sets":2,"reps":5,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.68,"lift":"deadlift"},{"exercise":"Vertical Pull of choice","sets":4,"reps":8,"tempo":"1.0.1","rest":90,"type":"rpe","label":"8RPE"}],"4":[{"exercise":"Pause Deadlift","sets":1,"reps":4,"tempo":"x","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Pause Deadlift","sets":2,"reps":4,"tempo":"x","rest":180,"type":"load_drop","label":"5% Load Drop"},{"exercise":"Bench +mini bands","sets":1,"reps":8,"tempo":"1.1.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Bench +mini bands","sets":1,"reps":8,"tempo":"1.1.1","rest":180,"type":"load_drop","label":"5% Load Drop"},{"exercise":"Barbell Overhead Press","sets":4,"reps":7,"tempo":"1.0.1","rest":120,"type":"rpe","label":"8RPE"},{"exercise":"1-Arm DB Rows","sets":5,"reps":8,"tempo":"1.0.1","rest":60,"type":"rpe","label":"8RPE"}]},"10":{"1":[{"exercise":"Competition Squat","sets":6,"reps":3,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.85,"lift":"squat"},{"exercise":"Competition Squat","sets":2,"reps":4,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.74,"lift":"squat"},{"exercise":"Competition Pause Bench","sets":7,"reps":4,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.85,"lift":"bench"},{"exercise":"Competition Pause Bench","sets":2,"reps":4,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.74,"lift":"bench"},{"exercise":"Bent Over Row","sets":4,"reps":6,"tempo":"1.0.1","rest":90,"type":"rpe","label":"8RPE"},{"exercise":"Rolling Planks","sets":4,"reps":20,"tempo":"x","rest":60,"type":"rpe","label":"7RPE"}],"2":[{"exercise":"Competition Deadlift","sets":5,"reps":3,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.85,"lift":"deadlift"},{"exercise":"Competition Deadlift","sets":2,"reps":4,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.74,"lift":"deadlift"},{"exercise":"Pin Press","sets":4,"reps":5,"tempo":"1.1.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Competition Squat","sets":3,"reps":5,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.71,"lift":"squat"},{"exercise":"Wide Grip Seated Row","sets":4,"reps":8,"tempo":"1.0.1","rest":60,"type":"rpe","label":"8RPE"}],"3":[{"exercise":"Pause Squat","sets":1,"reps":2,"tempo":"1.2.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Pause Squat","sets":3,"reps":2,"tempo":"1.2.1","rest":180,"type":"load_drop","label":"5% Load Drop"},{"exercise":"Competition Pause Bench","sets":6,"reps":4,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.75,"lift":"bench"},{"exercise":"Close Grip Bench","sets":1,"reps":3,"tempo":"1.1.1","rest":120,"type":"rpe","label":"9RPE"},{"exercise":"Close Grip Bench","sets":1,"reps":3,"tempo":"1.1.1","rest":120,"type":"load_drop","label":"5% Load Drop"},{"exercise":"Competition Deadlift","sets":3,"reps":5,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.71,"lift":"deadlift"},{"exercise":"Vertical Pull of choice","sets":4,"reps":8,"tempo":"1.0.1","rest":90,"type":"rpe","label":"8RPE"}],"4":[{"exercise":"Pause Deadlift","sets":1,"reps":2,"tempo":"x","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Pause Deadlift","sets":3,"reps":2,"tempo":"x","rest":180,"type":"load_drop","label":"5% Load Drop"},{"exercise":"Bench +mini bands","sets":1,"reps":7,"tempo":"1.1.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Bench +mini bands","sets":1,"reps":7,"tempo":"1.1.1","rest":180,"type":"load_drop","label":"5% Load Drop"},{"exercise":"Barbell Overhead Press","sets":3,"reps":8,"tempo":"1.0.1","rest":120,"type":"rpe","label":"8RPE"},{"exercise":"1-Arm DB Rows","sets":5,"reps":8,"tempo":"1.0.1","rest":60,"type":"rpe","label":"8RPE"}]},"11":{"1":[{"exercise":"Competition Squat","sets":3,"reps":3,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.83,"lift":"squat"},{"exercise":"Competition Squat","sets":2,"reps":4,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.76,"lift":"squat"},{"exercise":"Competition Pause Bench","sets":3,"reps":3,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.83,"lift":"bench"},{"exercise":"Competition Pause Bench","sets":2,"reps":4,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.76,"lift":"bench"},{"exercise":"Bent Over Row","sets":4,"reps":5,"tempo":"1.0.1","rest":90,"type":"rpe","label":"8RPE"},{"exercise":"Rolling Planks","sets":4,"reps":24,"tempo":"x","rest":60,"type":"rpe","label":"7RPE"}],"2":[{"exercise":"Competition Deadlift","sets":3,"reps":3,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.83,"lift":"deadlift"},{"exercise":"Competition Deadlift","sets":2,"reps":4,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.76,"lift":"deadlift"},{"exercise":"Pin Press","sets":4,"reps":3,"tempo":"1.1.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Competition Squat","sets":3,"reps":4,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.74,"lift":"squat"},{"exercise":"Wide Grip Seated Row","sets":4,"reps":8,"tempo":"1.0.1","rest":60,"type":"rpe","label":"8RPE"}],"3":[{"exercise":"Pause Squat","sets":2,"reps":3,"tempo":"1.2.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Competition Pause Bench","sets":5,"reps":3,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.78,"lift":"bench"},{"exercise":"Close Grip Bench","sets":2,"reps":2,"tempo":"1.1.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Competition Deadlift","sets":3,"reps":4,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.74,"lift":"deadlift"},{"exercise":"Vertical Pull of choice","sets":4,"reps":8,"tempo":"1.0.1","rest":180,"type":"rpe","label":"8RPE"}],"4":[{"exercise":"Pause Deadlift","sets":2,"reps":3,"tempo":"x","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Bench +mini bands","sets":1,"reps":6,"tempo":"1.1.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Bench +mini bands","sets":1,"reps":6,"tempo":"1.1.1","rest":180,"type":"load_drop","label":"5% Load Drop"},{"exercise":"Barbell Overhead Press","sets":3,"reps":5,"tempo":"1.0.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"1-Arm DB Rows","sets":5,"reps":8,"tempo":"1.0.1","rest":60,"type":"rpe","label":"8RPE"}]}},
"Weeks 12-15":{"12":{"1":[{"exercise":"Competition Squat","sets":1,"reps":3,"tempo":"1.0.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Competition Squat","sets":6,"reps":5,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.65,"lift":"squat"},{"exercise":"Competition Pause Bench","sets":1,"reps":3,"tempo":"1.1.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Competition Pause Bench","sets":7,"reps":5,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.65,"lift":"bench"},{"exercise":"Barbell Overhead Press","sets":1,"reps":6,"tempo":"1.0.1","rest":120,"type":"rpe","label":"9RPE"},{"exercise":"Barbell Overhead Press","sets":1,"reps":6,"tempo":"1.0.1","rest":120,"type":"load_drop","label":"-5% Load Drop"}],"2":[{"exercise":"Competition Deadlift","sets":1,"reps":3,"tempo":"1.0.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Competition Deadlift","sets":6,"reps":5,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.65,"lift":"deadlift"},{"exercise":"2ct Pause Bench","sets":1,"reps":4,"tempo":"1.2.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"2ct Pause Bench","sets":2,"reps":4,"tempo":"1.2.1","rest":180,"type":"load_drop","label":"5% Load Drop"},{"exercise":"High Bar Squat","sets":3,"reps":4,"tempo":"1.0.1","rest":180,"type":"rpe","label":"8RPE"}],"3":[{"exercise":"Pin Squat","sets":1,"reps":3,"tempo":"1.1.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Pin Squat","sets":1,"reps":4,"tempo":"1.1.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Pin Squat","sets":1,"reps":4,"tempo":"1.1.1","rest":180,"type":"load_drop","label":"-5% Load Drop"},{"exercise":"Close Grip Bench","sets":1,"reps":3,"tempo":"1.1.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Close Grip Bench","sets":2,"reps":3,"tempo":"1.1.1","rest":180,"type":"load_drop","label":"-5% Load Drop"},{"exercise":"Feet Up Bench","sets":1,"reps":5,"tempo":"1.1.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Feet Up Bench","sets":1,"reps":5,"tempo":"1.1.1","rest":180,"type":"load_drop","label":"-5% Load Drop"}],"4":[{"exercise":"Pause Deadlift","sets":1,"reps":3,"tempo":"x","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Pause Deadlift","sets":1,"reps":5,"tempo":"x","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Pause Deadlift","sets":1,"reps":5,"tempo":"x","rest":180,"type":"load_drop","label":"-5% Load Drop"},{"exercise":"Touch and Go Bench","sets":4,"reps":5,"tempo":"1.0.1","rest":180,"type":"rpe","label":"8RPE"}]},"13":{"1":[{"exercise":"Competition Squat","sets":1,"reps":2,"tempo":"1.0.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Competition Squat","sets":6,"reps":5,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.68,"lift":"squat"},{"exercise":"Competition Pause Bench","sets":1,"reps":2,"tempo":"1.1.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Competition Pause Bench","sets":7,"reps":5,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.68,"lift":"bench"},{"exercise":"Barbell Overhead Press","sets":1,"reps":7,"tempo":"1.0.1","rest":90,"type":"rpe","label":"9RPE"},{"exercise":"Barbell Overhead Press","sets":1,"reps":7,"tempo":"1.0.1","rest":90,"type":"load_drop","label":"-5% Load Drop"}],"2":[{"exercise":"Competition Deadlift","sets":1,"reps":2,"tempo":"1.0.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Competition Deadlift","sets":6,"reps":5,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.68,"lift":"deadlift"},{"exercise":"2ct Pause Bench","sets":3,"reps":5,"tempo":"1.2.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"High Bar Squat","sets":1,"reps":3,"tempo":"1.0.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"High Bar Squat","sets":1,"reps":3,"tempo":"1.0.1","rest":180,"type":"load_drop","label":"5% Load Drop"}],"3":[{"exercise":"Pin Squat","sets":1,"reps":2,"tempo":"1.1.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Pin Squat","sets":1,"reps":5,"tempo":"1.1.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Pin Squat","sets":1,"reps":5,"tempo":"1.1.1","rest":180,"type":"load_drop","label":"-5% Load Drop"},{"exercise":"Close Grip Bench","sets":1,"reps":2,"tempo":"1.1.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Close Grip Bench","sets":1,"reps":2,"tempo":"1.1.1","rest":180,"type":"load_drop","label":"-5% Load Drop"},{"exercise":"Feet Up Bench","sets":1,"reps":6,"tempo":"1.1.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Feet Up Bench","sets":1,"reps":6,"tempo":"1.1.1","rest":180,"type":"load_drop","label":"-5% Load Drop"}],"4":[{"exercise":"Pause Deadlift","sets":1,"reps":2,"tempo":"x","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Pause Deadlift","sets":3,"reps":4,"tempo":"x","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Touch and Go Bench","sets":4,"reps":4,"tempo":"1.0.1","rest":180,"type":"rpe","label":"8RPE"}]},"14":{"1":[{"exercise":"Competition Squat","sets":1,"reps":1,"tempo":"1.0.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Competition Squat","sets":4,"reps":4,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.72,"lift":"squat"},{"exercise":"Competition Pause Bench","sets":1,"reps":1,"tempo":"1.1.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Competition Pause Bench","sets":5,"reps":4,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.72,"lift":"bench"},{"exercise":"Barbell Overhead Press","sets":3,"reps":6,"tempo":"1.0.1","rest":120,"type":"rpe","label":"8RPE"}],"2":[{"exercise":"Competition Deadlift","sets":1,"reps":1,"tempo":"1.0.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Competition Deadlift","sets":4,"reps":4,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.72,"lift":"deadlift"},{"exercise":"2ct Pause Bench","sets":1,"reps":2,"tempo":"1.2.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"2ct Pause Bench","sets":2,"reps":2,"tempo":"1.2.1","rest":180,"type":"load_drop","label":"5% Load Drop"},{"exercise":"High Bar Squat","sets":1,"reps":4,"tempo":"1.0.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"High Bar Squat","sets":2,"reps":4,"tempo":"1.0.1","rest":180,"type":"load_drop","label":"5% Load Drop"}],"3":[{"exercise":"Pin Squat","sets":1,"reps":1,"tempo":"1.1.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Pin Squat","sets":1,"reps":2,"tempo":"1.1.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Pin Squat","sets":1,"reps":2,"tempo":"1.1.1","rest":180,"type":"load_drop","label":"-5% Load Drop"},{"exercise":"Close Grip Bench","sets":3,"reps":3,"tempo":"1.1.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Feet Up Bench","sets":1,"reps":3,"tempo":"1.1.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Feet Up Bench","sets":1,"reps":3,"tempo":"1.1.1","rest":180,"type":"load_drop","label":"-5% Load Drop"}],"4":[{"exercise":"Pause Deadlift","sets":1,"reps":1,"tempo":"x","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Pause Deadlift","sets":1,"reps":2,"tempo":"x","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Pause Deadlift","sets":2,"reps":2,"tempo":"x","rest":180,"type":"load_drop","label":"-5% Load Drop"},{"exercise":"Touch and Go Bench","sets":1,"reps":3,"tempo":"1.0.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Touch and Go Bench","sets":1,"reps":3,"tempo":"1.0.1","rest":180,"type":"load_drop","label":"-5% Load Drop"}]},"15":{"1":[{"exercise":"Competition Squat","sets":1,"reps":1,"tempo":"1.0.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Competition Squat","sets":3,"reps":3,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.76,"lift":"squat"},{"exercise":"Competition Pause Bench","sets":1,"reps":1,"tempo":"1.1.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Competition Pause Bench","sets":4,"reps":3,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.76,"lift":"bench"},{"exercise":"Barbell Overhead Press","sets":1,"reps":5,"tempo":"1.0.1","rest":90,"type":"rpe","label":"9RPE"},{"exercise":"Barbell Overhead Press","sets":1,"reps":5,"tempo":"1.0.1","rest":90,"type":"load_drop","label":"-5% Load Drop"}],"2":[{"exercise":"Competition Deadlift","sets":1,"reps":1,"tempo":"1.0.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Competition Deadlift","sets":3,"reps":3,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.76,"lift":"deadlift"},{"exercise":"2ct Pause Bench","sets":3,"reps":4,"tempo":"1.2.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"High Bar Squat","sets":2,"reps":2,"tempo":"1.0.1","rest":180,"type":"rpe","label":"8RPE"}],"3":[{"exercise":"Pin Squat","sets":1,"reps":1,"tempo":"1.1.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Pin Squat","sets":1,"reps":4,"tempo":"1.1.1","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Pin Squat","sets":2,"reps":4,"tempo":"1.1.1","rest":180,"type":"load_drop","label":"-5% Load Drop"},{"exercise":"Close Grip Bench","sets":1,"reps":4,"tempo":"1.1.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Close Grip Bench","sets":1,"reps":4,"tempo":"1.1.1","rest":180,"type":"load_drop","label":"-5% Load Drop"},{"exercise":"Feet Up Bench","sets":1,"reps":4,"tempo":"1.1.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Feet Up Bench","sets":1,"reps":4,"tempo":"1.1.1","rest":180,"type":"load_drop","label":"-5% Load Drop"}],"4":[{"exercise":"Pause Deadlift","sets":1,"reps":1,"tempo":"x","rest":180,"type":"rpe","label":"8RPE"},{"exercise":"Pause Deadlift","sets":1,"reps":4,"tempo":"x","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Pause Deadlift","sets":2,"reps":4,"tempo":"x","rest":180,"type":"load_drop","label":"-5% Load Drop"},{"exercise":"Touch and Go Bench","sets":1,"reps":3,"tempo":"1.0.1","rest":180,"type":"rpe","label":"9RPE"},{"exercise":"Touch and Go Bench","sets":2,"reps":3,"tempo":"1.0.1","rest":180,"type":"load_drop","label":"-5% Load Drop"}]}}},
"taper":{"5 Days from Competition":[{"exercise":"Competition Squat","sets":1,"reps":1,"tempo":"1.0.1","rest":180,"type":"opener","label":"Opener"},{"exercise":"Competition Squat","sets":3,"reps":2,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.82,"lift":"squat"},{"exercise":"Competition Pause Bench","sets":1,"reps":1,"tempo":"1.1.1","rest":180,"type":"opener","label":"Opener"},{"exercise":"Competition Pause Bench","sets":3,"reps":2,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.84,"lift":"bench"}],"4 Days from Competition":[{"exercise":"Competition Deadlift","sets":1,"reps":1,"tempo":"1.0.1","rest":180,"type":"opener","label":"Opener"},{"exercise":"Competition Deadlift","sets":2,"reps":2,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.82,"lift":"deadlift"},{"exercise":"Competition Pause Bench","sets":4,"reps":1,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.85,"lift":"bench"}],"3 Days From Competition":[{"exercise":"Competition Squat","sets":1,"reps":1,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.85,"lift":"squat"},{"exercise":"Competition Squat","sets":2,"reps":2,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.78,"lift":"squat"},{"exercise":"Competition Pause Bench","sets":1,"reps":1,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.85,"lift":"bench"},{"exercise":"Competition Pause Bench","sets":3,"reps":2,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.78,"lift":"bench"},{"exercise":"Competition Deadlift","sets":1,"reps":1,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.82,"lift":"deadlift"},{"exercise":"Competition Deadlift","sets":2,"reps":2,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.75,"lift":"deadlift"}],"2 Days From Competition":[{"exercise":"Competition Squat","sets":2,"reps":3,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.75,"lift":"squat"},{"exercise":"Competition Pause Bench","sets":3,"reps":3,"tempo":"1.1.1","rest":180,"type":"pct","pct":0.78,"lift":"bench"},{"exercise":"Competition Deadlift","sets":1,"reps":3,"tempo":"1.0.1","rest":180,"type":"pct","pct":0.75,"lift":"deadlift"}]}}`);

/* ============================= BROGAINS POWERBUILDING PROGRAM ============================= */
/* Percentages scale from each lift's Training Max (auto-regulated weekly via AMRAP).
   Base default TMs: squat=150 kg (330.69 lb), bench=120 kg (264.55 lb), deadlift=170 kg (374.79 lb). */
const PROGRAM_DATA_2 = (() => {
  const COND = [{ exercise: "Conditioning", sets: 1, reps: "x", tempo: "x", rest: 60, type: "text", label: "Interval 30:240 · EMOM Carrying · Mobility Routine" }];
  const day1Acc = (rackReps) => [
    { exercise: "Spoto Press", sets: 2, reps: 8, rest: 120, type: "rpe", label: "8RPE" },
    { exercise: "Dip", sets: 2, reps: 8, rest: 90, type: "rpe", label: "8RPE" },
    { exercise: "High Rack Pull", sets: 2, reps: rackReps, rest: 120, type: "rpe", label: "7RPE" },
    { exercise: "Wide Grip Seated Row", sets: 2, reps: 12, rest: 90, type: "rpe", label: "8RPE" },
    { exercise: "Pull-Up (Wide Grip)", sets: 2, reps: 12, rest: 90, type: "rpe", label: "8RPE" },
    { exercise: "Barbell Overhead Press", sets: 2, reps: 8, rest: 120, type: "rpe", label: "7RPE" },
    { exercise: "Hammer Curl", sets: 2, reps: 10, rest: 60, type: "rpe", label: "7RPE" },
  ];
  const day2Acc = () => [
    { exercise: "Speed Squat", sets: 2, reps: 3, rest: 120, type: "pct", pct: 0.60, lift: "squat" },
    { exercise: "Romanian Deadlift", sets: 2, reps: 12, rest: 120, type: "rpe", label: "8RPE" },
    { exercise: "Pause Deadlift", sets: 2, reps: 12, rest: 120, type: "rpe", label: "8RPE" },
  ];
  const dlDayAcc = () => [
    { exercise: "Incline Press", sets: 3, reps: 5, rest: 120, type: "rpe", label: "8RPE" },
    { exercise: "Chin-Up", sets: 2, reps: 8, rest: 90, type: "rpe", label: "9RPE" },
    { exercise: "Barbell Curl", sets: 2, reps: 8, rest: 60, type: "rpe", label: "7RPE" },
    { exercise: "Rear Delt Fly", sets: 2, reps: 15, rest: 60, type: "rpe", label: "8RPE" },
  ];
  const buildWeek = ({ hasDay3, dlDayKey, mainSets, mainReps, mainPct, dlLead, benchSingle, benchVolReps, benchVolPct, pauseSets, squatSingle, squatVolSets, squatVolReps, squatVolPct, frontSets, frontPct, rackReps }) => {
    const w = {
      "1": [
        { exercise: "Touch and Go Bench", sets: mainSets, reps: mainReps, rest: 180, type: "pct", pct: mainPct, lift: "bench" },
        { exercise: "Touch and Go Bench", sets: 1, reps: "AMRAP", rest: 180, type: "amrap", pct: 0.74, lift: "bench" },
        { exercise: "Speed Bench", sets: 2, reps: 3, rest: 120, type: "pct", pct: 0.60, lift: "bench" },
        ...day1Acc(rackReps),
      ],
      "2": [
        { exercise: "Competition Squat", sets: mainSets, reps: mainReps, rest: 180, type: "pct", pct: mainPct, lift: "squat" },
        { exercise: "Competition Squat", sets: 1, reps: "AMRAP", rest: 180, type: "amrap", pct: 0.74, lift: "squat" },
        ...day2Acc(),
      ],
    };
    if (hasDay3) w["3"] = COND;
    w[dlDayKey] = [
      ...dlLead.map(([sets, reps, pct]) => ({ exercise: "Competition Deadlift", sets, reps, rest: 180, type: "pct", pct, lift: "deadlift" })),
      { exercise: "Competition Deadlift", sets: 1, reps: "AMRAP", rest: 180, type: "amrap", pct: 0.74, lift: "deadlift" },
      ...(benchSingle ? [{ exercise: "Touch and Go Bench", sets: 1, reps: 1, rest: 180, type: "pct", pct: 0.86, lift: "bench" }] : []),
      { exercise: "Touch and Go Bench", sets: 3, reps: benchVolReps, rest: 150, type: "pct", pct: benchVolPct, lift: "bench" },
      { exercise: "3ct Pause Bench", sets: pauseSets, reps: 1, tempo: "1.3.1", rest: 180, type: "pct", pct: 0.76, lift: "bench" },
      ...dlDayAcc(),
    ];
    w["6"] = [
      ...(squatSingle ? [{ exercise: "Competition Squat", sets: 1, reps: 1, rest: 180, type: "pct", pct: 0.86, lift: "squat" }] : []),
      { exercise: "Competition Squat", sets: squatVolSets, reps: squatVolReps, rest: 180, type: "pct", pct: squatVolPct, lift: "squat" },
      { exercise: "Front Squat", sets: frontSets, reps: 8, rest: 150, type: "pct", pct: frontPct, lift: "squat" },
      { exercise: "Speed Deadlift", sets: 2, reps: 3, rest: 120, type: "pct", pct: 0.60, lift: "deadlift" },
    ];
    w["7"] = COND;
    return w;
  };
  const volBase = { hasDay3: true, dlDayKey: "4", mainSets: 2, mainReps: 5, mainPct: 0.73, dlLead: [[1, 5, 0.73], [1, 4, 0.73]], benchSingle: true, benchVolReps: 8, benchVolPct: 0.60, pauseSets: 2, squatSingle: true, squatVolSets: 3, squatVolReps: 8, squatVolPct: 0.60, frontSets: 4, frontPct: 0.48, rackReps: 7 };
  const volW4 = { hasDay3: true, dlDayKey: "4", mainSets: 3, mainReps: 3, mainPct: 0.78, dlLead: [[2, 3, 0.78], [1, 1, 0.78]], benchSingle: false, benchVolReps: 7, benchVolPct: 0.62, pauseSets: 2, squatSingle: false, squatVolSets: 3, squatVolReps: 7, squatVolPct: 0.62, frontSets: 3, frontPct: 0.50, rackReps: 7 };
  const climbBase = { hasDay3: true, dlDayKey: "5", mainSets: 2, mainReps: 4, mainPct: 0.753, dlLead: [[1, 4, 0.753], [1, 3, 0.753]], benchSingle: true, benchVolReps: 7, benchVolPct: 0.62, pauseSets: 2, squatSingle: true, squatVolSets: 3, squatVolReps: 7, squatVolPct: 0.62, frontSets: 4, frontPct: 0.50, rackReps: 7 };
  const climbW8 = { hasDay3: true, dlDayKey: "5", mainSets: 3, mainReps: 3, mainPct: 0.78, dlLead: [[3, 3, 0.78]], benchSingle: false, benchVolReps: 6, benchVolPct: 0.68, pauseSets: 1, squatSingle: false, squatVolSets: 4, squatVolReps: 6, squatVolPct: 0.68, frontSets: 4, frontPct: 0.544, rackReps: 7 };
  const intBase = { hasDay3: false, dlDayKey: "4", mainSets: 3, mainReps: 3, mainPct: 0.78, dlLead: [[2, 3, 0.78], [1, 1, 0.78]], benchSingle: true, benchVolReps: 6, benchVolPct: 0.68, pauseSets: 2, squatSingle: true, squatVolSets: 3, squatVolReps: 6, squatVolPct: 0.68, frontSets: 4, frontPct: 0.544, rackReps: 5 };
  return {
    trainingMaxes: { maxes: { squat: 330.69, bench: 264.55, deadlift: 374.79 }, round_to: 5 },
    phases: {
      "Volume (Weeks 1-4)": { "1": buildWeek(volBase), "2": buildWeek(volBase), "3": buildWeek(volBase), "4": buildWeek(volW4) },
      "Climbing (Weeks 5-8)": { "5": buildWeek(climbBase), "6": buildWeek(climbBase), "7": buildWeek(climbBase), "8": buildWeek(climbW8) },
      "Intensity (Weeks 9-10)": { "9": buildWeek(intBase), "10": buildWeek(intBase) },
    },
  };
})();
const PHASE_ORDER_2 = ["Volume (Weeks 1-4)", "Climbing (Weeks 5-8)", "Intensity (Weeks 9-10)"];

const PHASE_ORDER = ["Weeks 1-4", "Weeks 5-8", "Weeks 9-11", "Weeks 12-15", "Taper Week"];
const LIFT_META = {
  squat: { label: "Squat", color: "var(--cb-rust)" },
  bench: { label: "Bench", color: "var(--cb-blue)" },
  deadlift: { label: "Deadlift", color: "var(--cb-gold)" },
};

/* The parser only tags entry.lift for %RM-based sets (it reads the formula's
   training-max reference). RPE/opener/text/load-drop sets for the very same
   lifts (e.g. "2ct Pause Squat" run at RPE) never get tagged that way, so we
   fall back to matching the exercise name for every entry type. */
function inferLiftFromName(name) {
  if (!name) return null;
  const n = name.toLowerCase();
  if (n.includes("row")) return null; // e.g. "Seated Row (mimic bench movement)" is a row, not a bench press
  if (n.includes("squat")) return "squat";
  if (n.includes("deadlift")) return "deadlift";
  if (n.includes("bench") || n.includes("spoto") || n.includes("board press") || n.includes("pin press") || (n.includes("close grip") && n.includes("press"))) return "bench";
  return null;
}
function resolveLift(entry) {
  return entry.lift !== undefined ? entry.lift : inferLiftFromName(entry.exercise);
}

/* Merges any on-the-fly session swaps (`session.swaps[idx]`) on top of the
   base program entries for that day, attaching `swappedFrom` and `swapNote`
   so UI & stats credit the actual performed exercise and show what changed. */
function resolveSessionEntries(baseEntries, session) {
  const swaps = session?.swaps;
  if (!swaps) return baseEntries;
  return baseEntries.map((entry, idx) => {
    const sw = swaps[idx];
    if (!sw) return entry;
    return {
      ...entry,
      ...sw,
      swappedFrom: sw.swappedFrom || entry.exercise,
      swapNote: sw.note || "",
    };
  });
}

const PLATES_LB = [45, 35, 25, 10, 5, 2.5];
const PLATES_KG = [25, 20, 15, 10, 5, 2.5, 1.25];
const BAR_PRESETS = {
  standard: { kg: 20, lb: 45, label: "20 kg / 45 lb (standard)" },
  short: { kg: 15, lb: 33, label: "15 kg / 33 lb (short/women's)" },
};
const KG_PER_LB = 0.45359237;

const TAPER_LABELS_SORTED = Object.keys(PROGRAM_DATA.taper).sort((a, b) => {
  const na = parseInt(a);
  const nb = parseInt(b);
  return nb - na; // 5,4,3,2
});

/* ============================= UNIT / MATH HELPERS ============================= */
function lbToKg(lb) {
  return lb * KG_PER_LB;
}
function kgToLb(kg) {
  return kg / KG_PER_LB;
}
function roundToIncrement(value, inc) {
  if (!inc) inc = 1;
  return Math.round(value / inc) * inc;
}
function toDisplay(rawLb, unit, roundToLb, roundToKg) {
  if (rawLb == null || isNaN(rawLb)) return null;
  if (unit === "kg") return roundToIncrement(lbToKg(rawLb), roundToKg);
  return roundToIncrement(rawLb, roundToLb);
}
/* For actual logged weights (as opposed to prescribed/plate-rounded ones) —
   plain unit conversion only, no snapping to the nearest plate increment,
   so typing/editing an arbitrary number isn't corrupted mid-keystroke. */
function lbToDisplayRaw(lb, unit) {
  if (lb == null || isNaN(lb)) return null;
  const v = unit === "kg" ? lbToKg(lb) : lb;
  return Math.round(v * 100) / 100;
}
function displayToLb(value, unit) {
  if (value == null || value === "" || isNaN(value)) return null;
  return unit === "kg" ? kgToLb(Number(value)) : Number(value);
}
function calcRawLb(entry, maxesLb) {
  if ((entry.type !== "pct" && entry.type !== "amrap") || !entry.lift) return null;
  const tm = Number(maxesLb[entry.lift]);
  if (!tm || !entry.pct) return null;
  return tm * entry.pct;
}
function platesPerSide(totalDisplay, unit, barType) {
  const preset = BAR_PRESETS[barType] || BAR_PRESETS.standard;
  const bar = preset[unit];
  const set = unit === "kg" ? PLATES_KG : PLATES_LB;
  if (!totalDisplay || totalDisplay <= bar) return [];
  let remaining = (totalDisplay - bar) / 2;
  const result = [];
  for (const p of set) {
    while (remaining + 1e-6 >= p) {
      result.push(p);
      remaining -= p;
    }
  }
  return result;
}
function epleyE1rmLb(weightLb, reps) {
  if (!weightLb || !reps) return null;
  return weightLb * (1 + reps / 30);
}

function prescribedValues(entry, maxesLb, unit, roundToLb, roundToKg) {
  const r = entry.reps != null && String(entry.reps).trim() !== "" && !isNaN(Number(entry.reps)) ? Number(entry.reps) : null;
  let w = null;
  let rpe = null;
  if (entry.type === "pct" || entry.type === "amrap") {
    const raw = entry.pct != null ? calcRawLb(entry, maxesLb) : (entry.weight != null ? kgToLb(entry.weight) : null);
    const disp = raw != null ? toDisplay(raw, unit, roundToLb, roundToKg) : null;
    w = disp != null ? displayToLb(disp, unit) : null;
  } else if (entry.type === "abs" && entry.weight != null) {
    const disp = toDisplay(kgToLb(entry.weight), unit, roundToLb, roundToKg);
    w = disp != null ? displayToLb(disp, unit) : null;
  } else if (entry.type === "rpe" && entry.label) {
    const m = entry.label.match(/(\d+(\.\d+)?)/);
    rpe = m ? Number(m[1]) : null;
  }
  return { w, r, rpe };
}

function isMatchPrescribed(entry, log, prescribed) {
  if (entry.type === "pct" || entry.type === "abs") {
    if (log.w == null || log.r == null || prescribed.w == null || prescribed.r == null) return false;
    return Math.abs(log.w - prescribed.w) < 0.2 && Number(log.r) === prescribed.r;
  }
  if (entry.type === "rpe") {
    if (log.r == null || prescribed.r == null) return false;
    const rpeOk = prescribed.rpe == null || (log.rpe != null && Math.abs(log.rpe - prescribed.rpe) < 0.01);
    return Number(log.r) === prescribed.r && rpeOk;
  }
  if (prescribed.r != null) return log.r != null && Number(log.r) === prescribed.r;
  return false;
}

/* ============================= WEEK / DAY MAPPING ============================= */
function weekToPhase(week) {
  const w = Number(week);
  if (w >= 1 && w <= 4) return "Weeks 1-4";
  if (w >= 5 && w <= 8) return "Weeks 5-8";
  if (w >= 9 && w <= 11) return "Weeks 9-11";
  if (w >= 12 && w <= 15) return "Weeks 12-15";
  if (w === 16) return "Taper Week";
  return null;
}
function weekToPhase2(week) {
  const w = Number(week);
  if (w >= 1 && w <= 4) return "Volume (Weeks 1-4)";
  if (w >= 5 && w <= 8) return "Climbing (Weeks 5-8)";
  if (w >= 9 && w <= 10) return "Intensity (Weeks 9-10)";
  return null;
}
function getEntriesAbs2(week, day) {
  const w = Number(week);
  const phase = weekToPhase2(w);
  if (!phase) return [];
  return PROGRAM_DATA_2.phases[phase]?.[String(w)]?.[String(day)] || [];
}
function getEntriesAbs(week, day) {
  const w = Number(week);
  if (w === 16) {
    const label = TAPER_LABELS_SORTED[day - 1];
    return (label && PROGRAM_DATA.taper[label]) || [];
  }
  const phase = weekToPhase(w);
  if (!phase) return [];
  return PROGRAM_DATA.phases[phase]?.[String(w)]?.[String(day)] || [];
}
function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function buildBuiltinDef(id) {
  if (id === "brogains_v1") {
    const weeks = {};
    const weekPhases = {};
    for (let w = 1; w <= 10; w++) {
      const ph = weekToPhase2(w);
      weekPhases[String(w)] = ph;
      weeks[String(w)] = deepClone(PROGRAM_DATA_2.phases[ph]?.[String(w)] || {});
    }
    return {
      id: "brogains_v1",
      eyebrow: "Brogains Powerbuilding",
      title: "10-Week Program",
      shortLabel: "Brogains 10W",
      archiveDefault: "Brogains 10-Week Program",
      isBuiltin: true,
      weeksCount: 10,
      daysPerWeek: 7,
      hasTaper: false,
      trainingMaxes: deepClone(PROGRAM_DATA_2.trainingMaxes),
      weekPhases,
      weeks,
    };
  }
  const weeks = {};
  const weekPhases = {};
  for (let w = 1; w <= 15; w++) {
    const ph = weekToPhase(w);
    weekPhases[String(w)] = ph;
    weeks[String(w)] = deepClone(PROGRAM_DATA.phases[ph]?.[String(w)] || {});
  }
  weekPhases["16"] = "Taper Week";
  weeks["16"] = {};
  TAPER_LABELS_SORTED.forEach((lbl, i) => {
    weeks["16"][String(i + 1)] = deepClone(PROGRAM_DATA.taper[lbl] || []);
  });
  return {
    id: "cbb_v1",
    eyebrow: "Calgary Barbell",
    title: "16-Week Program",
    shortLabel: "CBB 16-Week",
    archiveDefault: "Calgary Barbell 16-Week Program",
    isBuiltin: true,
    weeksCount: 16,
    daysPerWeek: 4,
    hasTaper: true,
    trainingMaxes: deepClone(PROGRAM_DATA.trainingMaxes),
    weekPhases,
    weeks,
  };
}

const BUILTIN_PROGRAM_DEFS = {
  cbb_v1: buildBuiltinDef("cbb_v1"),
  brogains_v1: buildBuiltinDef("brogains_v1"),
};

function buildProgramMeta(def, isOverridden = false) {
  const weeksCount = Math.max(1, Math.min(24, Number(def.weeksCount) || 1));
  const daysPerWeek = Math.max(1, Math.min(7, Number(def.daysPerWeek || def.daysList?.length) || 4));
  const daysList = Array.from({ length: daysPerWeek }, (_, i) => i + 1);
  const hasTaper = !!def.hasTaper && weeksCount >= 16 && daysPerWeek === 4;
  const fallbackPhase = def.title || "Program";
  const weekToPhaseFn = (w) => {
    const nw = Number(w);
    if (!nw || nw < 1 || nw > weeksCount) return null;
    if (def.weekPhases?.[String(nw)]) return def.weekPhases[String(nw)];
    if (hasTaper && nw === 16) return "Taper Week";
    return fallbackPhase;
  };
  const phaseOrder = [];
  for (let w = 1; w <= weeksCount; w++) {
    const p = weekToPhaseFn(w);
    if (p && !phaseOrder.includes(p)) phaseOrder.push(p);
  }
  const trainingMaxes = def.trainingMaxes || { maxes: { squat: 100, bench: 100, deadlift: 100 }, round_to: 5 };
  return {
    id: def.id,
    eyebrow: def.eyebrow || "Custom Program",
    title: def.title || "Custom Program",
    shortLabel: def.shortLabel || (def.title || def.id).slice(0, 18),
    archiveDefault: def.archiveDefault || `${def.eyebrow ? def.eyebrow + " " : ""}${def.title || "Program"}`,
    isBuiltin: !!def.isBuiltin,
    isOverridden: !!isOverridden,
    data: { trainingMaxes },
    trainingMaxes,
    phaseOrder,
    weeksCount,
    daysPerWeek,
    daysList,
    hasTaper,
    weekPhases: def.weekPhases || {},
    weeks: def.weeks || {},
    weekToPhase: weekToPhaseFn,
    getEntries: (week, day) => def.weeks?.[String(Number(week))]?.[String(Number(day))] || [],
  };
}

function buildProgramRegistry(programOverrides = {}, customPrograms = {}) {
  const reg = {};
  Object.keys(BUILTIN_PROGRAM_DEFS).forEach((id) => {
    const base = BUILTIN_PROGRAM_DEFS[id];
    const ov = programOverrides?.[id];
    if (ov) {
      reg[id] = buildProgramMeta({ ...base, ...ov, id, isBuiltin: true }, true);
    } else {
      reg[id] = buildProgramMeta(base, false);
    }
  });
  Object.values(customPrograms || {}).forEach((cp) => {
    if (!cp || !cp.id || BUILTIN_PROGRAM_DEFS[cp.id]) return;
    reg[cp.id] = buildProgramMeta({ ...cp, isBuiltin: false }, false);
  });
  return reg;
}

function exportProgramSnapshot(prog) {
  if (!prog) return null;
  return {
    id: prog.id,
    eyebrow: prog.eyebrow,
    title: prog.title,
    shortLabel: prog.shortLabel,
    archiveDefault: prog.archiveDefault,
    isBuiltin: !!prog.isBuiltin,
    weeksCount: prog.weeksCount,
    daysPerWeek: prog.daysList?.length || prog.daysPerWeek || 4,
    hasTaper: !!prog.hasTaper,
    trainingMaxes: deepClone(prog.trainingMaxes || prog.data?.trainingMaxes || { maxes: { squat: 100, bench: 100, deadlift: 100 }, round_to: 5 }),
    weekPhases: deepClone(prog.weekPhases || {}),
    weeks: deepClone(prog.weeks || {}),
  };
}

const PROGRAMS = buildProgramRegistry({}, {});

function getProgramMeta(programId, programRegistry = PROGRAMS) {
  const reg = programRegistry || PROGRAMS;
  return reg[programId] || reg.cbb_v1 || PROGRAMS.cbb_v1;
}
function getEntriesForProgram(programId, week, day, programRegistry = PROGRAMS) {
  return getProgramMeta(programId, programRegistry).getEntries(week, day);
}
function resolveArchiveEntries(archive, week, day, programRegistry = PROGRAMS) {
  const snapWeeks = archive?.programSnapshot?.weeks;
  if (snapWeeks) {
    return snapWeeks[String(Number(week))]?.[String(Number(day))] || [];
  }
  return getEntriesForProgram(archive?.settings?.activeProgram || "cbb_v1", week, day, programRegistry);
}
function sessionKey(week, day) {
  return `session:${week}:${day}`;
}
const ALL_WEEKS = Array.from({ length: 16 }, (_, i) => i + 1);
const ALL_DAYS = [1, 2, 3, 4];

/* Fill in a short description for any exercise here, keyed by its exact
   name as it appears in PROGRAM_DATA (e.g. "Competition Squat"). Anything
   left out just shows a "no description yet" placeholder in the Exercises tab. */
const EXERCISE_DESCRIPTIONS = {
  "Rolling Planks": "Total reps, not per side.",
  "Side Planks": "Seconds per side.",
  "Birddogs": "Reps per side.",
  "Pin Press": "Set pins at chest level.",
  "Conditioning": "Interval 30:240, EMOM Carrying, and Mobility Routine.",
};

/* Scans all known programs (built-ins + overrides + custom programs),
   archived program snapshots, and session swaps to build the full catalog. */
function collectKnownExercises(allSessions, archives, activeProgram = "cbb_v1", programRegistry = PROGRAMS) {
  const reg = programRegistry || PROGRAMS;
  const seen = new Map();
  const addEntry = (entry, programId) => {
    if (!entry || !entry.exercise) return;
    const name = entry.exercise.trim();
    if (!name) return;
    if (!seen.has(name)) {
      seen.set(name, { exercise: name, lift: resolveLift(entry), programs: new Set(programId ? [programId] : []) });
    } else {
      const existing = seen.get(name);
      if (programId) existing.programs.add(programId);
      if (existing.lift == null) {
        const l = resolveLift(entry);
        if (l) existing.lift = l;
      }
    }
  };

  Object.values(reg).forEach((prog) => {
    for (let week = 1; week <= prog.weeksCount; week++) {
      for (const day of prog.daysList) {
        prog.getEntries(week, day).forEach((entry) => addEntry(entry, prog.id));
      }
    }
  });

  const scanSwaps = (sessionsMap, programId) => {
    Object.values(sessionsMap || {}).forEach((sess) => {
      Object.values(sess?.swaps || {}).forEach((sw) => addEntry(sw, programId));
    });
  };
  scanSwaps(allSessions, activeProgram);
  (archives || []).forEach((arc) => {
    const arcProgId = arc.settings?.activeProgram || null;
    if (arc.programSnapshot?.weeks) {
      Object.values(arc.programSnapshot.weeks).forEach((dayMap) => {
        Object.values(dayMap || {}).forEach((list) => {
          (list || []).forEach((entry) => addEntry(entry, arcProgId));
        });
      });
    }
    scanSwaps(arc.sessions, arcProgId);
  });
  return Array.from(seen.values()).sort((a, b) => a.exercise.localeCompare(b.exercise));
}

/* ============================= STORAGE HELPERS =============================
   Everything is stored in the browser's localStorage, so it persists on
   whatever device/browser each person is using — no server, no accounts,
   no shared data between devices. Kept async so every call site elsewhere
   in the app (which awaits these) didn't need to change. */
const STORAGE_PREFIX = "cbb_";
async function storageGet(key, fallback) {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + key);
    if (raw != null) return JSON.parse(raw);
  } catch (e) {
    /* not found, corrupted, or storage unavailable -> fallback */
  }
  return fallback;
}
async function storageSet(key, value) {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch (e) {
    console.error("storage set failed", e);
  }
}
async function storageListPrefix(prefix) {
  try {
    const fullPrefix = STORAGE_PREFIX + prefix;
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(fullPrefix)) keys.push(k.slice(STORAGE_PREFIX.length));
    }
    return keys;
  } catch (e) {
    return [];
  }
}
async function loadArchives() {
  return storageGet("archives", []);
}
async function saveArchive(archive) {
  const existing = await loadArchives();
  await storageSet("archives", [...existing, archive]);
}

async function loadAllSessions() {
  const keys = await storageListPrefix("session:");
  const map = {};
  await Promise.all(
    keys.map(async (k) => {
      const val = await storageGet(k, null);
      if (val) map[k.replace("session:", "")] = val;
    })
  );
  return map;
}

const EMPTY_SESSION = () => ({ completion: {}, logs: {}, notes: "", date: "", manuallyCompleted: false });

/* A shared AudioContext, created/resumed only inside a real user-gesture
   handler (e.g. tapping a set checkbox) so the browser's autoplay policy
   allows it. Once unlocked this way, it stays usable for the beep that
   plays later when the rest timer reaches zero (no gesture required then). */
let sharedAudioCtx = null;
function primeAudioCtx() {
  try {
    if (!sharedAudioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) sharedAudioCtx = new Ctx();
    }
    if (sharedAudioCtx && sharedAudioCtx.state === "suspended") sharedAudioCtx.resume();
  } catch (e) {
    /* Web Audio unavailable — the visual alert still works fine on its own. */
  }
}
function playRestCompleteTone() {
  const ctx = sharedAudioCtx;
  if (!ctx) return;
  try {
    const beep = (freq, startAt, dur) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.exponentialRampToValueAtTime(0.35, startAt + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startAt);
      osc.stop(startAt + dur + 0.02);
    };
    const t0 = ctx.currentTime;
    beep(880, t0, 0.16);
    beep(1046.5, t0 + 0.2, 0.22);
  } catch (e) {
    /* ignore playback errors */
  }
}

function vibrateRestComplete() {
  try {
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      navigator.vibrate([220, 100, 220, 100, 260]);
    }
  } catch (e) {
    /* ignore vibration errors */
  }
}

function notifyRestComplete(label) {
  try {
    if (typeof Notification === "undefined" || Notification.permission !== "granted") return;
    const inBackground =
      typeof document !== "undefined" &&
      (document.hidden || (typeof document.hasFocus === "function" && !document.hasFocus()));
    if (!inBackground) return;
    const n = new Notification("Rest Over", {
      body: label ? `${label} — ready for your next set` : "Ready for your next set",
      tag: "cbb-rest-timer",
      renotify: true,
    });
    n.onclick = () => {
      try {
        if (typeof window !== "undefined") window.focus();
        n.close();
      } catch (e) {
        /* ignore */
      }
    };
  } catch (e) {
    /* ignore Notification errors on browsers requiring service-worker notifications */
  }
}

function persistRestTimer(timerObj) {
  try {
    if (!timerObj) localStorage.removeItem(STORAGE_PREFIX + "rest_timer");
    else localStorage.setItem(STORAGE_PREFIX + "rest_timer", JSON.stringify(timerObj));
  } catch (e) {
    /* ignore storage errors */
  }
}

function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function totalSetsFor(entry) {
  const n = Math.round(Number(entry.sets));
  return Number.isFinite(n) && n > 0 ? n : 1;
}

/* Reads a per-set completion array for an entry, tolerant of the older
   single-boolean format (a fully-checked exercise from before per-set
   tracking existed) and of an array whose length no longer matches sets. */
function getSetStates(entry, session, idx) {
  const total = totalSetsFor(entry);
  const raw = session.completion?.[idx];
  if (Array.isArray(raw)) {
    const arr = raw.slice(0, total);
    while (arr.length < total) arr.push(false);
    return arr;
  }
  if (raw === true) return Array(total).fill(true);
  return Array(total).fill(false);
}

/* Whether every set of every exercise has actually been checked off,
   ignoring any manual override. */
function allSetsChecked(entries, session) {
  if (!entries || entries.length === 0) return false;
  return entries.every((entry, idx) => {
    const st = getSetStates(entry, session, idx);
    return st.length > 0 && st.every(Boolean);
  });
}

/* A day counts as complete either because every set was checked off, or
   because the person explicitly marked it complete anyway (e.g. they
   skipped an exercise or some sets but still want the program to move
   on). Everything that drives "is this day done" — the day-card badge,
   Next Workout progression, etc. — should go through this. */
function isDayComplete(entries, session) {
  if (session && session.manuallyCompleted) return true;
  return allSetsChecked(entries, session);
}

/* The day immediately after the most recently completed day, walking the
   program in order (week 1 day 1 ... week 16 day 4). If nothing has been
   completed yet, that's week 1 day 1. Returns null once the whole program
   is finished. */
function buildProgramSequence(programId = "cbb_v1", programRegistry = PROGRAMS) {
  const prog = getProgramMeta(programId, programRegistry);
  const sequence = [];
  for (let w = 1; w <= prog.weeksCount; w++) {
    for (const d of prog.daysList) {
      if (prog.getEntries(w, d).length > 0) sequence.push({ week: w, day: d });
    }
  }
  return sequence;
}

function computeNextWorkout(allSessions, programId = "cbb_v1", programRegistry = PROGRAMS) {
  const prog = getProgramMeta(programId, programRegistry);
  const sequence = buildProgramSequence(prog.id, programRegistry);
  let lastCompletedIndex = -1;
  sequence.forEach((pt, i) => {
    const session = allSessions[`${pt.week}:${pt.day}`];
    if (session && isDayComplete(resolveSessionEntries(prog.getEntries(pt.week, pt.day), session), session)) lastCompletedIndex = i;
  });
  const nextIndex = lastCompletedIndex + 1;
  return nextIndex < sequence.length ? sequence[nextIndex] : null;
}

/* The all-time heaviest logged weight per exercise, scanning both live
   sessions and any archived programs — the single source of truth for the
   all-time PB badge. */
function computeAllTimeBestWeights(allSessions, archives, activeProgram = "cbb_v1", programRegistry = PROGRAMS) {
  const map = {};
  const scanSessions = (sessionsMap, getBaseEntries) => {
    for (const key of Object.keys(sessionsMap || {})) {
      const [weekStr, dayStr] = key.split(":");
      const week = Number(weekStr);
      const day = Number(dayStr);
      const session = sessionsMap[key];
      const entries = resolveSessionEntries(getBaseEntries(week, day), session);
      entries.forEach((entry, idx) => {
        const log = session.logs?.[idx];
        if (!log || log.w == null) return;
        if (!map[entry.exercise] || log.w > map[entry.exercise]) map[entry.exercise] = log.w;
      });
    }
  };
  scanSessions(allSessions, (w, d) => getEntriesForProgram(activeProgram, w, d, programRegistry));
  (archives || []).forEach((archive) => scanSessions(archive.sessions || {}, (w, d) => resolveArchiveEntries(archive, w, d, programRegistry)));
  return map;
}

/* The heaviest logged weight per exercise within the current (live) program
   only — used for the current-program PB gold medal badge. */
function computeCurrentProgramBestWeights(allSessions, activeProgram = "cbb_v1", programRegistry = PROGRAMS) {
  const map = {};
  for (const key of Object.keys(allSessions || {})) {
    const [weekStr, dayStr] = key.split(":");
    const week = Number(weekStr);
    const day = Number(dayStr);
    const session = allSessions[key];
    const entries = resolveSessionEntries(getEntriesForProgram(activeProgram, week, day, programRegistry), session);
    entries.forEach((entry, idx) => {
      const log = session.logs?.[idx];
      if (!log || log.w == null) return;
      if (!map[entry.exercise] || log.w > map[entry.exercise]) map[entry.exercise] = log.w;
    });
  }
  return map;
}

/* ============================= SMALL UI PIECES ============================= */
function LiftBadge({ lift }) {
  const meta = LIFT_META[lift];
  if (!meta) return null;
  return (
    <span
      style={{
        display: "inline-block",
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: meta.color,
        marginRight: 7,
        flexShrink: 0,
      }}
    />
  );
}

/* PB badge icon — two variants:
   "current"  → gold medal  (best in the current program)
   "alltime"  → trophy cup  (best across all programs, including archives) */
function PBMedal({ size = 16, variant = "current" }) {
  if (variant === "alltime") {
    return (
      <span title="All-time personal best" aria-label="All-time personal best" style={{ display: "inline-flex", flexShrink: 0, lineHeight: 0 }}>
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="var(--cb-gold)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 3h12" />
          <path d="M6 3v5a6 6 0 0 0 12 0V3" />
          <path d="M4 3c0 3.5 1.5 6 2 7" />
          <path d="M20 3c0 3.5-1.5 6-2 7" />
          <path d="M12 14v4" />
          <path d="M9 21h6" />
        </svg>
      </span>
    );
  }
  /* default: "current" — the original gold medal */
  return (
    <span title="Current program personal best" aria-label="Current program personal best" style={{ display: "inline-flex", flexShrink: 0, lineHeight: 0 }}>
      <svg width={size} height={size} viewBox="0 0 24 24">
        <path d="M8.3 2h7.4l-2.1 7.5h-3.2L8.3 2z" fill="var(--cb-medal-gold)" />
        <circle cx="12" cy="15" r="6.6" fill="var(--cb-medal-gold)" stroke="var(--cb-medal-ribbon)" strokeWidth="1" />
        <path d="M12 11.6l1.05 2.15 2.35.35-1.7 1.65.4 2.35-2.1-1.1-2.1 1.1.4-2.35-1.7-1.65 2.35-.35 1.05-2.15z" fill="var(--cb-medal-ribbon)" />
      </svg>
    </span>
  );
}


function unitLabel(unit) {
  return unit === "kg" ? "kg" : "lb";
}

/* Shared list of the five main app sections, used by both the desktop
   text tabs and the mobile icon+label tabs so the two stay in sync. */
const NAV_TABS = [
  { value: "overview", label: "Week Overview", shortLabel: "Overview" },
  { value: "log", label: "Log", shortLabel: "Log" },
  { value: "calendar", label: "Calendar", shortLabel: "Calendar" },
  { value: "insights", label: "Insights", shortLabel: "Insights" },
  { value: "exercises", label: "Exercises", shortLabel: "Exercises" },
];

/* Simple line icons (stroke only, no fill) matching the weight of the
   gear/chevron/checkmark icons already used elsewhere in the app. */
function NavTabIcon({ value, size = 20 }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (value) {
    case "overview":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="7" height="7" rx="1.2" />
          <rect x="13" y="4" width="7" height="7" rx="1.2" />
          <rect x="4" y="13" width="7" height="7" rx="1.2" />
          <rect x="13" y="13" width="7" height="7" rx="1.2" />
        </svg>
      );
    case "log":
      return (
        <svg {...common}>
          <rect x="5" y="4" width="14" height="17" rx="2" />
          <rect x="9" y="2" width="6" height="4" rx="1" />
          <path d="M8.5 13l2.5 2.5L15.5 10" />
        </svg>
      );
    case "exercises":
      return (
        <svg {...common}>
          <rect x="2" y="9" width="3" height="6" rx="1" />
          <rect x="19" y="9" width="3" height="6" rx="1" />
          <rect x="6" y="7" width="2.5" height="10" rx="1" />
          <rect x="15.5" y="7" width="2.5" height="10" rx="1" />
          <line x1="8.5" y1="12" x2="15.5" y2="12" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <line x1="3" y1="9.5" x2="21" y2="9.5" />
          <line x1="8" y1="3" x2="8" y2="7" />
          <line x1="16" y1="3" x2="16" y2="7" />
        </svg>
      );
    case "insights":
      return (
        <svg {...common}>
          <path d="M4 17l5-6 4 4 7-9" />
          <circle cx="4" cy="17" r="1.1" fill="currentColor" stroke="none" />
          <circle cx="9" cy="11" r="1.1" fill="currentColor" stroke="none" />
          <circle cx="13" cy="15" r="1.1" fill="currentColor" stroke="none" />
          <circle cx="20" cy="6" r="1.1" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return null;
  }
}

function CollapsibleSection({ title, defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ marginTop: 14 }}>
      <div
        onClick={() => setOpen((o) => !o)}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          cursor: "pointer",
          paddingTop: 8,
          paddingBottom: 8,
          borderBottom: "1px solid var(--cb-border)",
        }}
      >
        <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: 13, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--cb-text-muted)" }}>
          {title}
        </span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--cb-text-faint)" strokeWidth="2" style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.15s" }}>
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {open && <div style={{ marginTop: 10 }}>{children}</div>}
    </div>
  );
}

function LoadDisplay({ entry, maxesLb, unit, roundToLb, roundToKg, barType, showPlates = true }) {
  if (entry.type === "pct") {
    const raw = calcRawLb(entry, maxesLb);
    const w = toDisplay(raw, unit, roundToLb, roundToKg);
    const plates = w && showPlates ? platesPerSide(w, unit, barType) : [];
    return (
      <div style={{ textAlign: "right", marginLeft: "auto" }}>
        <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 22, fontWeight: 600, color: "var(--cb-text-primary)" }}>
          {w ? `${w}` : "—"}
          <span style={{ fontSize: 12, color: "var(--cb-text-muted-2)", marginLeft: 4, fontFamily: "'IBM Plex Mono', monospace" }}>
            {unitLabel(unit)} · {Math.round(entry.pct * 100)}%
          </span>
        </div>
        {plates.length > 0 && (
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "var(--cb-text-faint)", marginTop: 2 }}>
            {plates.join(" / ")} <span style={{ opacity: 0.6 }}>per side</span>
          </div>
        )}
      </div>
    );
  }
  if (entry.type === "rpe") {
    return (
      <div style={{ textAlign: "right", marginLeft: "auto" }}>
        <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 20, fontWeight: 600, color: "var(--cb-text-primary)" }}>
          {entry.label.replace(/RPE/i, "")}
          <span style={{ fontSize: 12, color: "var(--cb-text-muted-2)", marginLeft: 3, fontFamily: "'IBM Plex Mono', monospace" }}>RPE</span>
        </div>
      </div>
    );
  }
  if (entry.type === "opener") {
    return (
      <div style={{ textAlign: "right", marginLeft: "auto" }}>
        <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 15, color: "var(--cb-gold)", textTransform: "uppercase", letterSpacing: "0.04em" }}>
          Opener
        </div>
      </div>
    );
  }
  if (entry.type === "load_drop") {
    return (
      <div style={{ textAlign: "right", marginLeft: "auto" }}>
        <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 14, color: "var(--cb-rust)" }}>{entry.label}</div>
      </div>
    );
  }
  if (entry.type === "text") {
    return (
      <div style={{ textAlign: "right", marginLeft: "auto" }}>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, color: "var(--cb-text-muted)" }}>{entry.label}</div>
      </div>
    );
  }
  if (entry.type === "abs") {
    const rawLb = entry.weight != null ? kgToLb(entry.weight) : null;
    const w = rawLb != null ? toDisplay(rawLb, unit, roundToLb, roundToKg) : null;
    const plates = w && showPlates ? platesPerSide(w, unit, barType) : [];
    return (
      <div style={{ textAlign: "right", marginLeft: "auto" }}>
        <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 22, fontWeight: 600, color: "var(--cb-text-primary)" }}>
          {w != null ? `${w}` : "—"}
          <span style={{ fontSize: 12, color: "var(--cb-text-muted-2)", marginLeft: 4, fontFamily: "'IBM Plex Mono', monospace" }}>
            {unitLabel(unit)}
          </span>
        </div>
        {plates.length > 0 && (
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "var(--cb-text-faint)", marginTop: 2 }}>
            {plates.join(" / ")} <span style={{ opacity: 0.6 }}>per side</span>
          </div>
        )}
      </div>
    );
  }
  if (entry.type === "amrap") {
    const raw = entry.pct != null ? calcRawLb(entry, maxesLb) : (entry.weight != null ? kgToLb(entry.weight) : null);
    const w = raw != null ? toDisplay(raw, unit, roundToLb, roundToKg) : null;
    const plates = w && showPlates ? platesPerSide(w, unit, barType) : [];
    return (
      <div style={{ textAlign: "right", marginLeft: "auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "flex-end" }}>
          <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: 12, fontWeight: 700, color: "var(--cb-gold)", textTransform: "uppercase", letterSpacing: "0.06em", border: "1px solid var(--cb-gold)", borderRadius: 4, padding: "2px 7px" }}>
            AMRAP
          </span>
          {w != null && (
            <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: 22, fontWeight: 600, color: "var(--cb-text-primary)" }}>
              {w}
              <span style={{ fontSize: 12, color: "var(--cb-text-muted-2)", marginLeft: 4, fontFamily: "'IBM Plex Mono', monospace" }}>
                {unitLabel(unit)}{entry.pct ? ` · ${Math.round(entry.pct * 100)}%` : ""}
              </span>
            </span>
          )}
        </div>
        {plates.length > 0 && (
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "var(--cb-text-faint)", marginTop: 2 }}>
            {plates.join(" / ")} <span style={{ opacity: 0.6 }}>per side</span>
          </div>
        )}
      </div>
    );
  }
  return null;
}
function LogField({ label, value, onChange, onBlur, step, placeholder, min, max }) {
  const handleChange = (raw) => {
    if (raw === "") {
      onChange(null);
      return;
    }
    let n = Number(raw);
    if (Number.isNaN(n)) {
      onChange(null);
      return;
    }
    if (min != null && n < min) n = min;
    if (max != null && n > max) n = max;
    onChange(n);
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: "1 1 0", minWidth: 0 }}>
      <span style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--cb-text-faint)", fontFamily: "'Oswald', sans-serif" }}>
        {label}
      </span>
      <input
        type="number"
        step={step || 1}
        min={min}
        max={max}
        value={value ?? ""}
        placeholder={placeholder || "-"}
        onChange={(e) => handleChange(e.target.value)}
        onBlur={onBlur}
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          minWidth: 0,
          padding: "12px 10px",
          background: "var(--cb-bg)",
          border: "1px solid var(--cb-border-strong)",
          borderRadius: 5,
          color: "var(--cb-text-primary)",
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 16,
        }}
      />
    </div>
  );
}

function verdictFor(entry, log, maxesLb, unit, roundToLb, roundToKg) {
  if (!log || entry.type === "amrap") return null;
  const { w: targetW, r: repsTarget } = prescribedValues(entry, maxesLb, unit, roundToLb, roundToKg);
  if (repsTarget == null) return null;

  const hasR = log.r != null;

  if (targetW == null) {
    if (!hasR) return null;
    if (log.r > repsTarget) return { text: "Exceeded", color: "var(--cb-green-light)" };
    if (log.r === repsTarget) return { text: "Hit", color: "var(--cb-text-muted-2)" };
    return { text: "Missed", color: "var(--cb-rust)" };
  }

  const W_EPS = 0.2;
  const hasW = log.w != null;
  const rMissed = hasR && log.r < repsTarget;
  const wMissed = hasW && log.w < targetW - W_EPS;
  if (rMissed || wMissed) return { text: "Missed", color: "var(--cb-rust)" };
  if (!hasR || !hasW) return null;

  const rExceeded = log.r > repsTarget;
  const wExceeded = log.w > targetW + W_EPS;
  if (rExceeded || wExceeded) return { text: "Exceeded", color: "var(--cb-green-light)" };
  return { text: "Hit", color: "var(--cb-text-muted-2)" };
}

function ExerciseRow({ entry, idx, setStates, onToggleSet, log, onLogChange, expanded, onToggleExpand, maxesLb, unit, roundToLb, roundToKg, barType, onOpenHistory, onViewInExercises, currentProgramBestLb, allTimeBestLb, onTriggerAmrap, onOpenSwap, onRevertSwap }) {
  const verdict = verdictFor(entry, log, maxesLb, unit, roundToLb, roundToKg);
  const prescribed = prescribedValues(entry, maxesLb, unit, roundToLb, roundToKg);
  const matched = isMatchPrescribed(entry, log, prescribed);
  const totalSets = setStates.length;
  const doneCount = setStates.filter(Boolean).length;
  const done = totalSets > 0 && doneCount === totalSets;
  const isAmrap = entry.type === "amrap";
  const isSwapped = !!entry.swappedFrom;

  /* Determine which PB badge (if any) to show. All-time supersedes current. */
  const isAllTimePB = log.w != null && allTimeBestLb != null && log.w >= allTimeBestLb;
  const isCurrentPB = !isAllTimePB && log.w != null && currentProgramBestLb != null && log.w >= currentProgramBestLb;
  const pbVariant = isAllTimePB ? "alltime" : isCurrentPB ? "current" : null;

  return (
    <div style={{ borderBottom: "1px solid var(--cb-border)" }}>
      <div
        className="cb-row"
        style={{
          padding: "14px 16px",
          borderLeft: done ? "3px solid var(--cb-green)" : isAmrap ? "3px solid var(--cb-gold)" : "3px solid transparent",
          transition: "border-color 0.15s ease",
          position: "relative",
        }}
      >
        {pbVariant && (
          <span style={{ position: "absolute", top: 10, right: 12 }}>
            <PBMedal size={18} variant={pbVariant} />
          </span>
        )}
        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", rowGap: 4, paddingRight: pbVariant ? 26 : 0 }}>
          {done ? (
            <span
              style={{
                width: 20,
                height: 20,
                borderRadius: "50%",
                background: "var(--cb-green)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                marginRight: 7,
              }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--cb-text-on-green)" strokeWidth="4">
                <path d="M4 12.5l5 5L20 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          ) : (
            <LiftBadge lift={resolveLift(entry)} />
          )}
          <span
            className="cb-name"
            onClick={(e) => {
              e.stopPropagation();
              if (onViewInExercises) onViewInExercises(entry.exercise);
            }}
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: 16,
              fontWeight: 500,
              color: done ? "var(--cb-green-text)" : "var(--cb-text-primary)",
              wordBreak: "break-word",
              cursor: "pointer",
              padding: "8px 4px",
              margin: "-8px -4px",
              display: "inline-block",
            }}
          >
            {entry.exercise}
          </span>
          {done && (
            <span
              style={{
                marginLeft: 10,
                fontFamily: "'Oswald', sans-serif",
                fontSize: 10,
                fontWeight: 700,
                color: "var(--cb-text-on-green)",
                background: "var(--cb-green-light)",
                borderRadius: 3,
                padding: "2px 7px",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Completed
            </span>
          )}
          {verdict && (
            <span style={{ marginLeft: 8, fontSize: 11, fontFamily: "'IBM Plex Mono', monospace", color: verdict.color, border: `1px solid ${verdict.color}`, borderRadius: 3, padding: "1px 6px" }}>
              {verdict.text}
            </span>
          )}
          {isSwapped && (
            <span
              title={entry.swapNote || `Swapped from ${entry.swappedFrom}`}
              style={{ marginLeft: 8, fontSize: 10, fontFamily: "'IBM Plex Mono', monospace", color: "var(--cb-blue)", border: "1px solid var(--cb-blue)", borderRadius: 3, padding: "1px 6px" }}
            >
              ⇄ from {entry.swappedFrom}
            </span>
          )}
        </div>

        <div className="cb-meta" style={{ display: "flex", gap: 16, marginTop: 6, fontFamily: "'IBM Plex Mono', monospace", fontSize: 14, color: "var(--cb-text-secondary)", flexWrap: "wrap" }}>
          <span>{entry.sets}×{entry.reps ?? "-"}</span>
          {entry.tempo && entry.tempo !== "x" && <span>tempo {entry.tempo}</span>}
          {entry.rest && <span>rest {entry.rest}s</span>}
          {isSwapped && entry.swapNote && <span style={{ color: "var(--cb-text-faint)", fontSize: 12 }}>({entry.swapNote})</span>}
        </div>

        <div className="cb-set-boxes" style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
          {setStates.map((checked, si) => (
            <div
              key={si}
              className="cb-set-box"
              onClick={() => onToggleSet(idx, si)}
              aria-label={`Set ${si + 1} of ${totalSets}`}
              style={{
                width: 29,
                height: 29,
                borderRadius: 5,
                border: `2px solid ${checked ? (done ? "var(--cb-green)" : "var(--cb-accent)") : isAmrap ? "var(--cb-gold)" : "var(--cb-border-muted)"}`,
                background: checked ? (done ? "var(--cb-green)" : "var(--cb-accent)") : "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              {checked ? (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={done ? "var(--cb-text-on-green)" : "var(--cb-text-on-accent)"} strokeWidth="3.5">
                  <path d="M4 12.5l5 5L20 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "var(--cb-text-faint)" }}>{si + 1}</span>
              )}
            </div>
          ))}
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: "var(--cb-text-faint)", marginLeft: 4 }}>
            {doneCount}/{totalSets}
          </span>
        </div>

        <div className="cb-row-bottom" style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", marginTop: 10, gap: 14 }}>
          <div className="cb-load" style={{ flex: 1, minWidth: 0, textAlign: "right" }}>
            <LoadDisplay entry={entry} maxesLb={maxesLb} unit={unit} roundToLb={roundToLb} roundToKg={roundToKg} barType={barType} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            {onOpenHistory && (
              <button
                className="cb-icon-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenHistory(entry.exercise);
                }}
                aria-label="View history for this exercise"
                title="History"
                style={{
                  width: 34,
                  height: 34,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "var(--cb-surface)",
                  border: "1px solid var(--cb-border-strong)",
                  borderRadius: "50%",
                  color: "var(--cb-text-muted)",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            )}
            <button
              className="cb-icon-btn"
              onClick={(e) => {
                e.stopPropagation();
                onToggleExpand(idx);
              }}
              aria-label="Log actual performance"
              style={{
                width: 34,
                height: 34,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "var(--cb-surface)",
                border: "1px solid var(--cb-border-strong)",
                borderRadius: "50%",
                color: "var(--cb-text-muted)",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ transform: expanded ? "rotate(180deg)" : "none", transition: "transform 0.15s" }}>
                <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {expanded && (
        <div className="cb-expand-panel" style={{ padding: "4px 16px 16px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
          {prescribed.r != null && (
            <label
              style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", userSelect: "none" }}
              onClick={() => {
                if (matched) {
                  onLogChange(idx, { w: null, r: null, rpe: null });
                } else {
                  onLogChange(idx, { w: prescribed.w, r: prescribed.r, rpe: prescribed.rpe });
                }
              }}
            >
              <span
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 3,
                  border: `2px solid ${matched ? "var(--cb-accent)" : "var(--cb-border-muted)"}`,
                  background: matched ? "var(--cb-accent)" : "transparent",
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {matched && (
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--cb-text-on-accent)" strokeWidth="4">
                    <path d="M4 12.5l5 5L20 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <span style={{ fontSize: 12, fontFamily: "'IBM Plex Mono', monospace", color: "var(--cb-text-muted)" }}>Hit it exactly as prescribed</span>
            </label>
          )}
          <div style={{ display: "flex", gap: 10, flexWrap: "nowrap", alignItems: "flex-end" }}>
            <LogField label={`Weight (${unitLabel(unit)})`} value={log.w == null ? null : lbToDisplayRaw(log.w, unit)} onChange={(v) => onLogChange(idx, { ...log, w: displayToLb(v, unit) })} step={unit === "kg" ? 1.25 : 2.5} min={0} />
            <LogField
              label="Reps"
              value={log.r}
              onChange={(v) => {
                const nextW = log.w == null && isAmrap && prescribed.w != null ? prescribed.w : log.w;
                onLogChange(idx, { ...log, w: nextW, r: v });
              }}
              onBlur={() => {
                if (isAmrap && done && log.r > 0 && onTriggerAmrap) {
                  onTriggerAmrap(idx, { ...log, w: log.w ?? prescribed.w });
                }
              }}
              step={1}
              min={1}
              max={50}
            />
            <LogField label="RPE" value={log.rpe} onChange={(v) => onLogChange(idx, { ...log, rpe: v })} step={0.5} min={1} max={10} />
          </div>
          {isAmrap && log.r > 0 && onTriggerAmrap && (
            <button
              onClick={() => onTriggerAmrap(idx, { ...log, w: log.w ?? prescribed.w })}
              style={{
                padding: "9px 12px",
                background: "rgba(224,164,88,0.14)",
                border: "1px solid var(--cb-gold)",
                borderRadius: 5,
                color: "var(--cb-gold)",
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 600,
                fontSize: 12,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                cursor: "pointer",
                alignSelf: "flex-start",
              }}
            >
              Calculate &amp; Update Training Max →
            </button>
          )}
          {onOpenSwap && (
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", paddingTop: 4 }}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenSwap(idx);
                }}
                style={{
                  padding: "8px 12px",
                  background: "transparent",
                  border: "1px solid var(--cb-border-strong)",
                  borderRadius: 5,
                  color: "var(--cb-text-secondary)",
                  fontFamily: "'Oswald', sans-serif",
                  fontWeight: 600,
                  fontSize: 11,
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  cursor: "pointer",
                }}
              >
                {isSwapped ? "⇄ Edit Swap" : "⇄ Swap Exercise"}
              </button>
              {isSwapped && onRevertSwap && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRevertSwap(idx);
                  }}
                  style={{
                    padding: "8px 12px",
                    background: "transparent",
                    border: "1px solid var(--cb-rust)",
                    borderRadius: 5,
                    color: "var(--cb-rust)",
                    fontFamily: "'Oswald', sans-serif",
                    fontWeight: 600,
                    fontSize: 11,
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                    cursor: "pointer",
                  }}
                >
                  ↺ Revert to {entry.swappedFrom}
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function NotesBox({ value, onChange }) {
  return (
    <div style={{ marginTop: 18 }}>
      <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--cb-text-faint)", marginBottom: 6 }}>
        Session Notes
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="How did it feel? Aches, energy, anything worth remembering..."
        rows={3}
        style={{
          width: "100%",
          resize: "vertical",
          background: "var(--cb-surface)",
          border: "1px solid var(--cb-border-strong)",
          borderRadius: 6,
          color: "var(--cb-accent)",
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 13,
          padding: 12,
        }}
      />
    </div>
  );
}

/* ============================= AMRAP RESULT MODAL ============================= */
function AMRAPResultModal({ lift, weightLb, reps, currentTMLb, unit, roundToKg, roundToLb, onApply, onDismiss }) {
  const stepDisplay = unit === "kg" ? (roundToKg || 2.5) : (roundToLb || 5);
  const stepLb = displayToLb(stepDisplay, unit);
  const e1rmLb = epleyE1rmLb(weightLb, reps);
  const currentNumLb = Number(currentTMLb) || 0;
  const maxIncreaseLb = kgToLb(7.5);

  let proposedTMLb = e1rmLb != null ? Math.min(e1rmLb, currentNumLb + maxIncreaseLb) : currentNumLb;
  proposedTMLb = Math.max(proposedTMLb, currentNumLb);
  if (unit === "kg") {
    proposedTMLb = kgToLb(roundToIncrement(lbToKg(proposedTMLb), stepDisplay));
  } else {
    proposedTMLb = roundToIncrement(proposedTMLb, stepDisplay);
  }

  const [adjustedTMLb, setAdjustedTMLb] = useState(proposedTMLb);
  const adjustedDisp = lbToDisplayRaw(adjustedTMLb, unit);
  const currentDisp = lbToDisplayRaw(currentNumLb, unit);
  const deltaDisp = Math.round(((adjustedDisp ?? 0) - (currentDisp ?? 0)) * 10) / 10;
  const e1rmDisplay = e1rmLb != null ? Math.round(unit === "kg" ? lbToKg(e1rmLb) : e1rmLb) : "—";
  const weightDisplay = lbToDisplayRaw(weightLb, unit);
  const liftLabel = LIFT_META[lift]?.label || lift;

  const nudge = (dir) => {
    setAdjustedTMLb((prev) => {
      const next = Math.max(0, prev + dir * stepLb);
      return unit === "kg"
        ? kgToLb(roundToIncrement(lbToKg(next), stepDisplay))
        : roundToIncrement(next, stepDisplay);
    });
  };

  return (
    <div
      style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,0,0,0.78)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
      onClick={onDismiss}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 10, width: "100%", maxWidth: 360, padding: 24, boxShadow: "0 24px 60px rgba(0,0,0,0.7)" }}
      >
        <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.18em", color: "var(--cb-gold)", marginBottom: 4 }}>AMRAP Complete</div>
        <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 20, fontWeight: 700, color: "var(--cb-text-primary)", marginBottom: 18 }}>{liftLabel} Training Max</div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 20 }}>
          {[
            { label: "Weight", value: `${weightDisplay ?? "—"} ${unitLabel(unit)}` },
            { label: "Reps", value: String(reps) },
            { label: "E1RM", value: `${e1rmDisplay} ${unitLabel(unit)}` },
          ].map(({ label, value }) => (
            <div key={label} style={{ textAlign: "center", background: "var(--cb-surface-2)", borderRadius: 6, padding: "10px 6px" }}>
              <div style={{ fontSize: 9, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>{label}</div>
              <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, color: "var(--cb-accent)" }}>{value}</div>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 22 }}>
          <div style={{ fontSize: 11, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--cb-text-muted)", marginBottom: 10 }}>New Training Max</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button
              onClick={() => nudge(-1)}
              style={{ width: 38, height: 38, borderRadius: 6, border: "1px solid var(--cb-border-strong)", background: "transparent", color: "var(--cb-text-muted)", fontSize: 22, lineHeight: 1, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
            >−</button>
            <div style={{ flex: 1, textAlign: "center" }}>
              <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 30, fontWeight: 700, color: "var(--cb-gold)" }}>{adjustedDisp} {unitLabel(unit)}</div>
              <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, marginTop: 3, color: deltaDisp > 0 ? "var(--cb-green-light)" : deltaDisp < 0 ? "var(--cb-rust)" : "var(--cb-text-faint)" }}>
                {deltaDisp > 0 ? "+" : ""}{deltaDisp} {unitLabel(unit)} from {currentDisp} {unitLabel(unit)}
              </div>
            </div>
            <button
              onClick={() => nudge(1)}
              style={{ width: 38, height: 38, borderRadius: 6, border: "1px solid var(--cb-border-strong)", background: "transparent", color: "var(--cb-text-muted)", fontSize: 22, lineHeight: 1, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
            >+</button>
          </div>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={onDismiss}
            style={{ flex: 1, padding: "13px 0", background: "transparent", border: "1px solid var(--cb-border-strong)", borderRadius: 5, color: "var(--cb-text-muted)", fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.04em", cursor: "pointer" }}
          >Keep Current</button>
          <button
            onClick={() => onApply(Math.round(adjustedTMLb * 100) / 100)}
            style={{ flex: 1, padding: "13px 0", background: "var(--cb-gold)", border: "none", borderRadius: 5, color: "#1c1a17", fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.04em", cursor: "pointer" }}
          >Apply</button>
        </div>
      </div>
    </div>
  );
}

/* ============================= SWAP EXERCISE MODAL ============================= */
function SwapExerciseModal({ baseEntry, currentEntry, knownExercises, existingLog, existingSets, onSave, onRevert, onClose }) {
  const isAlreadySwapped = !!currentEntry.swappedFrom;
  const origName = baseEntry?.exercise || currentEntry.exercise;
  const [exerciseName, setExerciseName] = useState(currentEntry.exercise);
  const swapNameRef = useRef(null);
  const [search, setSearch] = useState("");
  const [keepPrescription, setKeepPrescription] = useState(true);
  const [setsVal, setSetsVal] = useState(String(currentEntry.sets ?? 3));
  const [repsVal, setRepsVal] = useState(String(currentEntry.reps ?? 8));
  const [loadType, setLoadType] = useState(() => (currentEntry.type === "abs" ? "rpe" : currentEntry.type || "rpe"));
  const [rpeVal, setRpeVal] = useState(() => {
    const m = currentEntry.type === "rpe" && currentEntry.label ? currentEntry.label.match(/(\d+(\.\d+)?)/) : null;
    return m ? m[1] : "8";
  });
  const [pctVal, setPctVal] = useState(() => (currentEntry.pct ? String(Math.round(currentEntry.pct * 1000) / 10) : "70"));
  const [pctLift, setPctLift] = useState(() => resolveLift(currentEntry) || "bench");
  const [labelVal, setLabelVal] = useState(() =>
    currentEntry.type !== "pct" && currentEntry.type !== "amrap" && currentEntry.type !== "rpe" && currentEntry.label
      ? currentEntry.label
      : ""
  );
  const [restVal, setRestVal] = useState(currentEntry.rest != null ? String(currentEntry.rest) : "90");
  const [note, setNote] = useState(currentEntry.swapNote || "");

  const hasExistingData =
    (existingLog && (existingLog.w != null || existingLog.r != null || existingLog.rpe != null)) ||
    (Array.isArray(existingSets) && existingSets.some(Boolean));
  const [clearLoggedData, setClearLoggedData] = useState(true);

  const origLift = resolveLift(baseEntry || currentEntry);
  const filteredExercises = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = knownExercises.filter((ex) => !q || ex.exercise.toLowerCase().includes(q));
    return list.sort((a, b) => {
      const aMatch = origLift && a.lift === origLift ? 0 : 1;
      const bMatch = origLift && b.lift === origLift ? 0 : 1;
      if (aMatch !== bMatch) return aMatch - bMatch;
      return a.exercise.localeCompare(b.exercise);
    });
  }, [knownExercises, search, origLift]);

  const handleSave = () => {
    const trimmed = exerciseName.trim();
    if (!trimmed) return;
    const matchedKnown = knownExercises.find((ex) => ex.exercise.toLowerCase() === trimmed.toLowerCase());
    let autoLift = matchedKnown ? matchedKnown.lift : (inferLiftFromName(trimmed) ?? origLift ?? null);
    if (keepPrescription && (currentEntry.type === "pct" || currentEntry.type === "amrap") && !autoLift && origLift) {
      autoLift = origLift;
    }
    const swap = {
      exercise: trimmed,
      swappedFrom: origName,
      note: note.trim(),
      lift: autoLift,
    };

    if (!keepPrescription) {
      const parsedSets = Math.max(1, Math.round(Number(setsVal) || 1));
      const trimmedReps = repsVal.trim();
      const parsedReps =
        trimmedReps.toUpperCase() === "AMRAP"
          ? "AMRAP"
          : trimmedReps === "x"
          ? "x"
          : Math.max(1, Math.round(Number(trimmedReps) || 1));
      swap.sets = parsedSets;
      swap.reps = loadType === "amrap" ? "AMRAP" : parsedReps;
      swap.type = loadType;
      const parsedRest = Number(restVal);
      if (Number.isFinite(parsedRest) && parsedRest > 0) swap.rest = Math.round(parsedRest);
      else delete swap.rest;

      if (loadType === "rpe") {
        swap.label = `${rpeVal || 8}RPE`;
        delete swap.pct;
      } else if (loadType === "pct" || loadType === "amrap") {
        swap.pct = Math.max(0.05, Math.min(1.5, (Number(pctVal) || 70) / 100));
        swap.lift = pctLift;
        delete swap.label;
      } else if (loadType === "load_drop") {
        swap.label = labelVal.trim() || "5% Load Drop";
        delete swap.pct;
      } else if (loadType === "opener") {
        swap.label = "Opener";
        delete swap.pct;
      } else {
        swap.label = labelVal.trim() || "As prescribed";
        delete swap.pct;
      }
    }

    const shouldClear = hasExistingData && clearLoggedData && trimmed !== currentEntry.exercise;
    onSave(swap, shouldClear);
  };

  return (
    <div
      onClick={onClose}
      style={{ position: "fixed", inset: 0, zIndex: 95, background: "rgba(10,9,8,0.78)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--cb-surface)",
          border: "1px solid var(--cb-border-strong)",
          borderRadius: 10,
          width: "100%",
          maxWidth: 440,
          maxHeight: "100%",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxShadow: "0 24px 60px rgba(0,0,0,0.7)",
        }}
      >
        <div style={{ flexShrink: 0, padding: "16px 18px 12px", borderBottom: "1px solid var(--cb-border)", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.18em", color: "var(--cb-blue)", marginBottom: 3 }}>
              Swap Exercise (Today Only)
            </div>
            <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 18, fontWeight: 700, color: "var(--cb-text-primary)", wordBreak: "break-word" }}>
              Replacing: {origName}
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            style={{ width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", background: "transparent", border: "none", color: "var(--cb-text-faint)", fontSize: 22, lineHeight: 1, cursor: "pointer", flexShrink: 0, margin: "-6px -6px 0 0" }}
          >
            ×
          </button>
        </div>

        <div className="cb-scroll-pane" style={{ flex: 1, minHeight: 0, overflowY: "auto", WebkitOverflowScrolling: "touch", padding: 18 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <label style={{ display: "block", fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--cb-text-faint)", marginBottom: 6 }}>
              Replacement exercise name
            </label>
            <div style={{ position: "relative" }}>
              <input
                ref={swapNameRef}
                type="text"
                value={exerciseName}
                onChange={(e) => {
                  const nextName = e.target.value;
                  setExerciseName(nextName);
                  const known = knownExercises.find((ex) => ex.exercise.toLowerCase() === nextName.trim().toLowerCase());
                  const inferred = known ? known.lift : inferLiftFromName(nextName);
                  if (inferred) setPctLift(inferred);
                }}
                placeholder="Type a new exercise or pick below…"
                style={{
                  width: "100%",
                  padding: exerciseName ? "10px 38px 10px 12px" : "10px 12px",
                  background: "var(--cb-bg)",
                  border: "1px solid var(--cb-border-strong)",
                  borderRadius: 6,
                  color: "var(--cb-text-primary)",
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 14,
                }}
              />
              {exerciseName && (
                <button
                  type="button"
                  onClick={() => {
                    setExerciseName("");
                    if (swapNameRef.current) swapNameRef.current.focus();
                  }}
                  aria-label="Clear exercise name"
                  style={{
                    position: "absolute",
                    top: "50%",
                    right: 4,
                    transform: "translateY(-50%)",
                    width: 32,
                    height: 32,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "transparent",
                    border: "none",
                    color: "var(--cb-text-muted)",
                    fontSize: 20,
                    lineHeight: 1,
                    cursor: "pointer",
                  }}
                >
                  ×
                </button>
              )}
            </div>
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--cb-text-faint)" }}>
                Quick-pick existing exercise
              </span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter list…"
                style={{
                  width: 140,
                  padding: "4px 8px",
                  background: "var(--cb-bg)",
                  border: "1px solid var(--cb-border)",
                  borderRadius: 4,
                  color: "var(--cb-text-secondary)",
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 11,
                }}
              />
            </div>
            <div className="cb-scroll-pane" style={{ maxHeight: 140, border: "1px solid var(--cb-border)", borderRadius: 6, background: "var(--cb-bg)" }}>
              {filteredExercises.map((ex) => {
                const selected = ex.exercise.toLowerCase() === exerciseName.trim().toLowerCase();
                return (
                  <div
                    key={ex.exercise}
                    onClick={() => {
                      setExerciseName(ex.exercise);
                      if (ex.lift) setPctLift(ex.lift);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "8px 10px",
                      borderBottom: "1px solid var(--cb-border-2)",
                      cursor: "pointer",
                      background: selected ? "rgba(61,126,166,0.18)" : "transparent",
                    }}
                  >
                    <span style={{ display: "flex", alignItems: "center", fontFamily: "'Oswald', sans-serif", fontSize: 13, color: selected ? "var(--cb-text-primary)" : "var(--cb-text-secondary)" }}>
                      <LiftBadge lift={ex.lift} />
                      {ex.exercise}
                    </span>
                    {origLift && ex.lift === origLift && (
                      <span style={{ fontSize: 9, fontFamily: "'IBM Plex Mono', monospace", color: "var(--cb-text-faint)", textTransform: "uppercase" }}>
                        {LIFT_META[origLift]?.label}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ borderTop: "1px solid var(--cb-border)", paddingTop: 12 }}>
            <label
              style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", userSelect: "none" }}
              onClick={() => setKeepPrescription((k) => !k)}
            >
              <span
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 3,
                  border: `2px solid ${keepPrescription ? "var(--cb-accent)" : "var(--cb-border-muted)"}`,
                  background: keepPrescription ? "var(--cb-accent)" : "transparent",
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {keepPrescription && (
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--cb-text-on-accent)" strokeWidth="4">
                    <path d="M4 12.5l5 5L20 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <span style={{ fontSize: 12, fontFamily: "'IBM Plex Mono', monospace", color: "var(--cb-text-secondary)" }}>
                Keep programmed sets, reps &amp; load
              </span>
            </label>

            {!keepPrescription && (
              <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                  <div>
                    <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Sets</div>
                    <input type="number" min={1} max={20} value={setsVal} onChange={(e) => setSetsVal(e.target.value)} style={{ width: "100%", padding: "8px", background: "var(--cb-bg)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 14 }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Reps</div>
                    <input type="text" value={loadType === "amrap" ? "AMRAP" : repsVal} disabled={loadType === "amrap"} onChange={(e) => setRepsVal(e.target.value)} style={{ width: "100%", padding: "8px", background: "var(--cb-bg)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 14, opacity: loadType === "amrap" ? 0.6 : 1 }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Rest (s)</div>
                    <input type="number" min={0} step={15} value={restVal} onChange={(e) => setRestVal(e.target.value)} style={{ width: "100%", padding: "8px", background: "var(--cb-bg)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 14 }} />
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  <div>
                    <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Load Type</div>
                    <select value={loadType} onChange={(e) => setLoadType(e.target.value)} style={{ width: "100%", padding: "8px", background: "var(--cb-bg)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }}>
                      <option value="rpe">RPE</option>
                      <option value="pct">% of TM</option>
                      <option value="amrap">AMRAP (% of TM)</option>
                      <option value="text">Text / Note</option>
                    </select>
                  </div>
                  {loadType === "rpe" && (
                    <div>
                      <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Target RPE</div>
                      <input type="number" step={0.5} min={5} max={10} value={rpeVal} onChange={(e) => setRpeVal(e.target.value)} style={{ width: "100%", padding: "8px", background: "var(--cb-bg)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 14 }} />
                    </div>
                  )}
                  {(loadType === "pct" || loadType === "amrap") && (
                    <div>
                      <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>% of TM</div>
                      <input type="number" step={1} min={10} max={120} value={pctVal} onChange={(e) => setPctVal(e.target.value)} style={{ width: "100%", padding: "8px", background: "var(--cb-bg)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 14 }} />
                    </div>
                  )}
                  {(loadType === "text" || loadType === "load_drop") && (
                    <div>
                      <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Label</div>
                      <input type="text" value={labelVal} onChange={(e) => setLabelVal(e.target.value)} placeholder="e.g. 30s or Light" style={{ width: "100%", padding: "8px", background: "var(--cb-bg)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }} />
                    </div>
                  )}
                </div>
                {(loadType === "pct" || loadType === "amrap") && (
                  <div>
                    <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Based on Training Max</div>
                    <select value={pctLift} onChange={(e) => setPctLift(e.target.value)} style={{ width: "100%", padding: "8px", background: "var(--cb-bg)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }}>
                      <option value="squat">Squat TM</option>
                      <option value="bench">Bench TM</option>
                      <option value="deadlift">Deadlift TM</option>
                    </select>
                  </div>
                )}
              </div>
            )}
          </div>

          <div>
            <label style={{ display: "block", fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--cb-text-faint)", marginBottom: 6 }}>
              Swap note (optional)
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Incline bench taken, shoulder sore…"
              style={{
                width: "100%",
                padding: "9px 12px",
                background: "var(--cb-bg)",
                border: "1px solid var(--cb-border-strong)",
                borderRadius: 6,
                color: "var(--cb-text-secondary)",
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 12,
              }}
            />
          </div>

          {hasExistingData && exerciseName.trim() !== currentEntry.exercise && (
            <label
              style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", userSelect: "none" }}
              onClick={() => setClearLoggedData((v) => !v)}
            >
              <span
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 3,
                  border: `2px solid ${clearLoggedData ? "var(--cb-rust)" : "var(--cb-border-muted)"}`,
                  background: clearLoggedData ? "var(--cb-rust)" : "transparent",
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {clearLoggedData && (
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--cb-text-on-accent)" strokeWidth="4">
                    <path d="M4 12.5l5 5L20 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <span style={{ fontSize: 12, fontFamily: "'IBM Plex Mono', monospace", color: "var(--cb-rust-light-text)" }}>
                Clear existing logged sets/weights for this slot
              </span>
            </label>
          )}
          </div>
        </div>

        <div style={{ flexShrink: 0, padding: "12px 18px 16px", borderTop: "1px solid var(--cb-border)", display: "flex", gap: 8 }}>
          {isAlreadySwapped && (
            <button
              onClick={onRevert}
              style={{ padding: "12px 12px", background: "transparent", border: "1px solid var(--cb-rust)", borderRadius: 5, color: "var(--cb-rust)", fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: 12, textTransform: "uppercase", cursor: "pointer" }}
            >
              Revert
            </button>
          )}
          <button
            onClick={onClose}
            style={{ flex: 1, padding: "12px 0", background: "transparent", border: "1px solid var(--cb-border-strong)", borderRadius: 5, color: "var(--cb-text-muted)", fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: 12, textTransform: "uppercase", cursor: "pointer" }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!exerciseName.trim()}
            style={{ flex: 1, padding: "12px 0", background: "var(--cb-accent)", border: "none", borderRadius: 5, color: "var(--cb-text-on-accent)", fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 12, textTransform: "uppercase", cursor: exerciseName.trim() ? "pointer" : "default", opacity: exerciseName.trim() ? 1 : 0.5 }}
          >
            Save Swap
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================= PROGRAM EDITOR HELPERS & MODAL ============================= */
function initProgramDraft(progMeta) {
  const weeksCount = Math.max(1, Math.min(24, Number(progMeta.weeksCount) || 1));
  const daysPerWeek = Math.max(1, Math.min(7, Number(progMeta.daysList?.length || progMeta.daysPerWeek) || 4));
  const weeks = {};
  for (let w = 1; w <= weeksCount; w++) {
    weeks[String(w)] = {};
    for (let d = 1; d <= daysPerWeek; d++) {
      const list = progMeta.getEntries ? progMeta.getEntries(w, d) : (progMeta.weeks?.[String(w)]?.[String(d)] || []);
      weeks[String(w)][String(d)] = (list || []).map((entry, idx) => ({ ...deepClone(entry), _origIdx: idx }));
    }
  }
  return {
    id: progMeta.id,
    eyebrow: progMeta.eyebrow || "Custom Program",
    title: progMeta.title || "Custom Program",
    shortLabel: progMeta.shortLabel || (progMeta.title || "Custom").slice(0, 18),
    archiveDefault: progMeta.archiveDefault || `${progMeta.eyebrow || "Custom"} ${progMeta.title || "Program"}`,
    isBuiltin: !!progMeta.isBuiltin,
    weeksCount,
    daysPerWeek,
    hasTaper: !!progMeta.hasTaper,
    trainingMaxes: deepClone(progMeta.trainingMaxes || progMeta.data?.trainingMaxes || { maxes: { squat: 100, bench: 100, deadlift: 100 }, round_to: 5 }),
    weekPhases: deepClone(progMeta.weekPhases || {}),
    weeks,
  };
}

function stripDraftForSave(draft) {
  const weeksCount = Math.max(1, Math.min(24, Number(draft.weeksCount) || 1));
  const daysPerWeek = Math.max(1, Math.min(7, Number(draft.daysPerWeek) || 4));
  const cleanWeeks = {};
  for (let w = 1; w <= weeksCount; w++) {
    cleanWeeks[String(w)] = {};
    for (let d = 1; d <= daysPerWeek; d++) {
      const raw = draft.weeks?.[String(w)]?.[String(d)] || [];
      cleanWeeks[String(w)][String(d)] = raw.map((entry) => {
        const { _origIdx, ...rest } = entry;
        return rest;
      });
    }
  }
  const title = (draft.title || "").trim() || "Custom Program";
  const eyebrow = (draft.eyebrow || "").trim() || "Custom Program";
  return {
    id: draft.id,
    eyebrow,
    title,
    shortLabel: title.slice(0, 18),
    archiveDefault: `${eyebrow} ${title}`,
    isBuiltin: !!draft.isBuiltin,
    weeksCount,
    daysPerWeek,
    hasTaper: !!draft.hasTaper && weeksCount >= 16 && daysPerWeek === 4,
    trainingMaxes: deepClone(draft.trainingMaxes || { maxes: { squat: 100, bench: 100, deadlift: 100 }, round_to: 5 }),
    weekPhases: deepClone(draft.weekPhases || {}),
    weeks: cleanWeeks,
  };
}

function hasSlotLoggedData(session, idx) {
  if (!session || idx == null) return false;
  const log = session.logs?.[idx];
  if (log && (log.w != null || log.r != null || log.rpe != null)) return true;
  const comp = session.completion?.[idx];
  if (comp === true || (Array.isArray(comp) && comp.some(Boolean))) return true;
  if (session.swaps?.[idx]) return true;
  return false;
}

function remapProgramSessions(allSessions, draft, editingProgramId, activeProgramId) {
  if (!allSessions || editingProgramId !== activeProgramId) return {};
  const remapped = {};
  for (const key of Object.keys(allSessions)) {
    const [wStr, dStr] = key.split(":");
    const sess = allSessions[key];
    if (!sess) continue;
    const dayEntries = draft.weeks?.[wStr]?.[dStr];
    if (!Array.isArray(dayEntries)) continue;
    // Check if indices stayed 1:1 with no deletions of existing indices
    const oldKeys = new Set([
      ...Object.keys(sess.completion || {}),
      ...Object.keys(sess.logs || {}),
      ...Object.keys(sess.swaps || {}),
    ]);
    const isIdentity =
      oldKeys.size === 0 ||
      Array.from(oldKeys).every((k) => {
        const ki = Number(k);
        return dayEntries[ki] && dayEntries[ki]._origIdx === ki;
      });
    if (isIdentity) continue;

    const nextComp = {};
    const nextLogs = {};
    const nextSwaps = {};
    dayEntries.forEach((entry, newIdx) => {
      const oldIdx = entry._origIdx;
      if (oldIdx == null) return;
      if (sess.completion?.[oldIdx] !== undefined) nextComp[newIdx] = sess.completion[oldIdx];
      if (sess.logs?.[oldIdx] !== undefined) nextLogs[newIdx] = sess.logs[oldIdx];
      if (sess.swaps?.[oldIdx] !== undefined) nextSwaps[newIdx] = sess.swaps[oldIdx];
    });
    remapped[key] = { ...sess, completion: nextComp, logs: nextLogs, swaps: nextSwaps };
  }
  return remapped;
}

function formatEntrySummary(entry) {
  const parts = [`${entry.sets ?? 1}×${entry.reps ?? "-"}`];
  if (entry.type === "pct") {
    const liftName = LIFT_META[entry.lift]?.label || "";
    parts.push(`${Math.round((entry.pct || 0) * 100)}%${liftName ? " " + liftName : ""}`);
  } else if (entry.type === "amrap") {
    const liftName = LIFT_META[entry.lift]?.label || "";
    parts.push(`AMRAP ${Math.round((entry.pct || 0) * 100)}%${liftName ? " " + liftName : ""}`);
  } else if (entry.type === "abs") {
    parts.push(`${entry.weight ?? 0} kg`);
  } else if (entry.label) {
    parts.push(entry.label);
  }
  if (entry.tempo && entry.tempo !== "x") parts.push(`tempo ${entry.tempo}`);
  if (entry.rest) parts.push(`${entry.rest}s`);
  return parts.join(" · ");
}

function ProgramExerciseForm({ initialEntry, knownExercises, customDescriptions, onSave, onCancel }) {
  const isEditing = !!initialEntry;
  const [name, setName] = useState(initialEntry?.exercise || "");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestionsWrapRef = useRef(null);
  const formNameRef = useRef(null);

  useEffect(() => {
    if (!showSuggestions) return;
    const onPointerDown = (e) => {
      if (suggestionsWrapRef.current && !suggestionsWrapRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [showSuggestions]);
  const [liftChoice, setLiftChoice] = useState(() => {
    if (!initialEntry) return "auto";
    if (initialEntry.lift === undefined) return "auto";
    return initialEntry.lift || "none";
  });
  const [description, setDescription] = useState(() => {
    const n = initialEntry?.exercise || "";
    return (n && (customDescriptions?.[n] ?? EXERCISE_DESCRIPTIONS[n])) || "";
  });
  const [setsVal, setSetsVal] = useState(String(initialEntry?.sets ?? 3));
  const [repsVal, setRepsVal] = useState(String(initialEntry?.reps ?? 8));
  const [tempoVal, setTempoVal] = useState(initialEntry?.tempo && initialEntry.tempo !== "x" ? String(initialEntry.tempo) : "");
  const [restVal, setRestVal] = useState(initialEntry?.rest != null ? String(initialEntry.rest) : "120");
  const [loadType, setLoadType] = useState(initialEntry?.type || "rpe");
  const [rpeVal, setRpeVal] = useState(() => {
    const m = initialEntry?.type === "rpe" && initialEntry?.label ? initialEntry.label.match(/(\d+(\.\d+)?)/) : null;
    return m ? m[1] : "8";
  });
  const [pctVal, setPctVal] = useState(() => (initialEntry?.pct ? String(Math.round(initialEntry.pct * 1000) / 10) : "75"));
  const [pctLift, setPctLift] = useState(() => (initialEntry ? resolveLift(initialEntry) || "squat" : "squat"));
  const [absWeightKg, setAbsWeightKg] = useState(() => (initialEntry?.weight != null ? String(initialEntry.weight) : "60"));
  const [labelVal, setLabelVal] = useState(() =>
    initialEntry && initialEntry.type !== "pct" && initialEntry.type !== "amrap" && initialEntry.type !== "rpe" && initialEntry.label
      ? initialEntry.label
      : ""
  );

  const suggestions = useMemo(() => {
    const q = name.trim().toLowerCase();
    return knownExercises.filter((ex) => !q || ex.exercise.toLowerCase().includes(q));
  }, [knownExercises, name]);

  const selectKnown = (ex) => {
    setName(ex.exercise);
    setLiftChoice(ex.lift || "none");
    if (ex.lift) setPctLift(ex.lift);
    const desc = customDescriptions?.[ex.exercise] ?? EXERCISE_DESCRIPTIONS[ex.exercise] ?? "";
    setDescription(desc);
    setShowSuggestions(false);
  };

  const handleSubmit = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const matchedKnown = knownExercises.find((ex) => ex.exercise.toLowerCase() === trimmed.toLowerCase());
    const resolvedLift =
      liftChoice === "auto"
        ? (matchedKnown ? matchedKnown.lift : inferLiftFromName(trimmed))
        : liftChoice === "none"
        ? null
        : liftChoice;

    const parsedSets = Math.max(1, Math.min(30, Math.round(Number(setsVal) || 1)));
    const trimmedReps = repsVal.trim();
    const parsedReps =
      loadType === "amrap" || trimmedReps.toUpperCase() === "AMRAP"
        ? "AMRAP"
        : trimmedReps.toLowerCase() === "x"
        ? "x"
        : Math.max(1, Math.round(Number(trimmedReps) || 1));

    const entry = {
      ...(initialEntry?._origIdx != null ? { _origIdx: initialEntry._origIdx } : {}),
      exercise: matchedKnown ? matchedKnown.exercise : trimmed,
      sets: parsedSets,
      reps: parsedReps,
      type: loadType,
    };
    const parsedTempo = tempoVal.trim();
    if (parsedTempo) entry.tempo = parsedTempo;
    const parsedRest = Number(restVal);
    if (Number.isFinite(parsedRest) && parsedRest > 0) entry.rest = Math.round(parsedRest);

    if (loadType === "pct" || loadType === "amrap") {
      entry.pct = Math.max(0.05, Math.min(1.5, (Number(pctVal) || 70) / 100));
      entry.lift = liftChoice !== "auto" && liftChoice !== "none" ? liftChoice : pctLift;
    } else if (loadType === "abs") {
      entry.weight = Math.max(0, Number(absWeightKg) || 0);
      if (resolvedLift) entry.lift = resolvedLift;
    } else if (loadType === "rpe") {
      entry.label = `${rpeVal || 8}RPE`;
      if (resolvedLift !== undefined) entry.lift = resolvedLift;
    } else if (loadType === "load_drop") {
      entry.label = labelVal.trim() || "5% Load Drop";
      if (resolvedLift !== undefined) entry.lift = resolvedLift;
    } else if (loadType === "opener") {
      entry.label = "Opener";
      if (resolvedLift !== undefined) entry.lift = resolvedLift;
    } else {
      entry.label = labelVal.trim() || "As prescribed";
      if (resolvedLift !== undefined) entry.lift = resolvedLift;
    }

    onSave(entry, description.trim());
  };

  return (
    <div style={{ background: "var(--cb-bg)", border: "1px solid var(--cb-accent)", borderRadius: 8, padding: 14, display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--cb-accent)" }}>
          {isEditing ? `Edit: ${initialEntry.exercise}` : "Add Exercise"}
        </span>
        <button onClick={onCancel} style={{ background: "transparent", border: "none", color: "var(--cb-text-faint)", fontSize: 18, cursor: "pointer", lineHeight: 1 }}>×</button>
      </div>

      <div ref={suggestionsWrapRef} style={{ position: "relative" }}>
        <label style={{ display: "block", fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>
          Exercise name (pick existing or type custom)
        </label>
        <div style={{ position: "relative" }}>
          <input
            ref={formNameRef}
            type="text"
            value={name}
            onFocus={() => setShowSuggestions(true)}
            onChange={(e) => {
              const val = e.target.value;
              setName(val);
              setShowSuggestions(true);
              const matched = knownExercises.find((ex) => ex.exercise.toLowerCase() === val.trim().toLowerCase());
              if (matched?.lift) setPctLift(matched.lift);
            }}
            placeholder="e.g. Competition Squat or Pendulum Squat…"
            style={{ width: "100%", padding: name ? "9px 34px 9px 10px" : "9px 10px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 5, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }}
          />
          {name && (
            <button
              type="button"
              onClick={() => {
                setName("");
                setShowSuggestions(true);
                if (formNameRef.current) formNameRef.current.focus();
              }}
              aria-label="Clear exercise name"
              style={{ position: "absolute", top: "50%", right: 2, transform: "translateY(-50%)", width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", background: "transparent", border: "none", color: "var(--cb-text-muted)", fontSize: 18, lineHeight: 1, cursor: "pointer" }}
            >
              ×
            </button>
          )}
        </div>
        {showSuggestions && suggestions.length > 0 && (
          <div style={{ marginTop: 4, border: "1px solid var(--cb-border-strong)", borderRadius: 5, background: "var(--cb-surface-2)", overflow: "hidden" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "5px 10px", borderBottom: "1px solid var(--cb-border)" }}>
              <span style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--cb-text-faint)" }}>
                Existing exercises ({suggestions.length})
              </span>
              <button
                type="button"
                onClick={() => setShowSuggestions(false)}
                style={{ background: "transparent", border: "none", color: "var(--cb-accent)", fontFamily: "'Oswald', sans-serif", fontSize: 11, fontWeight: 600, textTransform: "uppercase", cursor: "pointer", padding: "2px 4px" }}
              >
                Hide
              </button>
            </div>
            <div className="cb-scroll-pane" style={{ maxHeight: 150, overflowY: "auto", WebkitOverflowScrolling: "touch" }}>
              {suggestions.map((ex) => (
                <div
                  key={ex.exercise}
                  onClick={() => selectKnown(ex)}
                  style={{ display: "flex", alignItems: "center", padding: "7px 10px", borderBottom: "1px solid var(--cb-border-2)", cursor: "pointer", fontFamily: "'Oswald', sans-serif", fontSize: 13, color: "var(--cb-text-secondary)" }}
                >
                  <LiftBadge lift={ex.lift} />
                  {ex.exercise}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div>
        <label style={{ display: "block", fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>
          Lift category
        </label>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {[
            { key: "auto", label: "Auto" },
            { key: "squat", label: "Squat" },
            { key: "bench", label: "Bench" },
            { key: "deadlift", label: "Deadlift" },
            { key: "none", label: "Accessory" },
          ].map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => {
                setLiftChoice(opt.key);
                if (opt.key === "squat" || opt.key === "bench" || opt.key === "deadlift") setPctLift(opt.key);
              }}
              style={{
                padding: "5px 9px",
                borderRadius: 4,
                border: `1px solid ${liftChoice === opt.key ? "var(--cb-accent)" : "var(--cb-border-strong)"}`,
                background: liftChoice === opt.key ? "var(--cb-accent)" : "transparent",
                color: liftChoice === opt.key ? "var(--cb-text-on-accent)" : "var(--cb-text-muted)",
                fontFamily: "'Oswald', sans-serif",
                fontSize: 11,
                fontWeight: 600,
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 }}>
        <div>
          <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Sets</div>
          <input type="number" min={1} max={30} value={setsVal} onChange={(e) => setSetsVal(e.target.value)} style={{ width: "100%", padding: "7px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }} />
        </div>
        <div>
          <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Reps</div>
          <input type="text" value={loadType === "amrap" ? "AMRAP" : repsVal} disabled={loadType === "amrap"} onChange={(e) => setRepsVal(e.target.value)} style={{ width: "100%", padding: "7px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, opacity: loadType === "amrap" ? 0.6 : 1 }} />
        </div>
        <div>
          <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Tempo</div>
          <input type="text" value={tempoVal} onChange={(e) => setTempoVal(e.target.value)} placeholder="1.0.1" style={{ width: "100%", padding: "7px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }} />
        </div>
        <div>
          <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Rest (s)</div>
          <input type="number" min={0} step={15} value={restVal} onChange={(e) => setRestVal(e.target.value)} style={{ width: "100%", padding: "7px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <div>
          <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Load Type</div>
          <select value={loadType} onChange={(e) => setLoadType(e.target.value)} style={{ width: "100%", padding: "8px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 12 }}>
            <option value="pct">% of TM</option>
            <option value="amrap">AMRAP (% of TM)</option>
            <option value="rpe">RPE</option>
            <option value="abs">Fixed Weight (kg)</option>
            <option value="load_drop">Load Drop</option>
            <option value="opener">Opener</option>
            <option value="text">Text / Note</option>
          </select>
        </div>

        {(loadType === "pct" || loadType === "amrap") && (
          <div>
            <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>% of TM</div>
            <input type="number" step={0.5} min={5} max={150} value={pctVal} onChange={(e) => setPctVal(e.target.value)} style={{ width: "100%", padding: "7px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }} />
          </div>
        )}
        {loadType === "rpe" && (
          <div>
            <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Target RPE</div>
            <input type="number" step={0.5} min={5} max={10} value={rpeVal} onChange={(e) => setRpeVal(e.target.value)} style={{ width: "100%", padding: "7px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }} />
          </div>
        )}
        {loadType === "abs" && (
          <div>
            <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Weight (kg)</div>
            <input type="number" step={1.25} min={0} value={absWeightKg} onChange={(e) => setAbsWeightKg(e.target.value)} style={{ width: "100%", padding: "7px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }} />
          </div>
        )}
        {(loadType === "load_drop" || loadType === "text") && (
          <div>
            <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Label</div>
            <input type="text" value={labelVal} onChange={(e) => setLabelVal(e.target.value)} placeholder={loadType === "load_drop" ? "5% Load Drop" : "e.g. 45s"} style={{ width: "100%", padding: "7px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 12 }} />
          </div>
        )}
      </div>

      {(loadType === "pct" || loadType === "amrap") && (
        <div>
          <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Training Max Reference</div>
          <select value={pctLift} onChange={(e) => setPctLift(e.target.value)} style={{ width: "100%", padding: "7px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 12 }}>
            <option value="squat">Squat TM</option>
            <option value="bench">Bench TM</option>
            <option value="deadlift">Deadlift TM</option>
          </select>
        </div>
      )}

      <div>
        <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>
          Exercise note / description (optional, shown in Exercises tab)
        </div>
        <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="e.g. Pause 2s off chest…" style={{ width: "100%", padding: "7px 10px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-secondary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 12 }} />
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <button type="button" onClick={onCancel} style={{ flex: 1, padding: "9px 0", background: "transparent", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-muted)", fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: 12, textTransform: "uppercase", cursor: "pointer" }}>
          Cancel
        </button>
        <button type="button" onClick={handleSubmit} disabled={!name.trim()} style={{ flex: 1, padding: "9px 0", background: "var(--cb-accent)", border: "none", borderRadius: 4, color: "var(--cb-text-on-accent)", fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 12, textTransform: "uppercase", cursor: name.trim() ? "pointer" : "default", opacity: name.trim() ? 1 : 0.5 }}>
          {isEditing ? "Update Exercise" : "Add to Day"}
        </button>
      </div>
    </div>
  );
}

function ProgramEditorModal({
  programRegistry,
  activeProgram,
  allSessions,
  knownExercises,
  customDescriptions,
  onSaveProgram,
  onResetBuiltin,
  onCreateCustomProgram,
  onDeleteCustomProgram,
  onSaveDescription,
  onClose,
}) {
  const programList = useMemo(() => Object.values(programRegistry), [programRegistry]);
  const [selectedId, setSelectedId] = useState(activeProgram || "cbb_v1");
  const [draft, setDraft] = useState(() => initProgramDraft(getProgramMeta(activeProgram, programRegistry)));
  const [dirty, setDirty] = useState(false);
  const [editWeek, setEditWeek] = useState(1);
  const [editDay, setEditDay] = useState(1);
  const [editingIdx, setEditingIdx] = useState(null); // null | "new" | number
  const [showMetaEdit, setShowMetaEdit] = useState(false);
  const [showCreatePanel, setShowCreatePanel] = useState(false);
  const [bulkMode, setBulkMode] = useState(null); // null | "day" | "week"
  const [bulkTargets, setBulkTargets] = useState(() => new Set());

  // New / Clone Program form state
  const [newMode, setNewMode] = useState("clone"); // "clone" | "blank"
  const [cloneSourceId, setCloneSourceId] = useState(activeProgram || "cbb_v1");
  const [newTitle, setNewTitle] = useState("");
  const [newEyebrow, setNewEyebrow] = useState("Custom Program");
  const [newWeeks, setNewWeeks] = useState("8");
  const [newDays, setNewDays] = useState("4");

  const loadProgramIntoDraft = (id) => {
    const meta = getProgramMeta(id, programRegistry);
    setSelectedId(id);
    setDraft(initProgramDraft(meta));
    setDirty(false);
    setEditWeek(1);
    setEditDay(1);
    setEditingIdx(null);
    setBulkMode(null);
    setShowMetaEdit(false);
  };

  const handleSelectProgram = (nextId) => {
    if (nextId === selectedId) return;
    if (dirty && !window.confirm("Discard unsaved edits to this program?")) return;
    loadProgramIntoDraft(nextId);
  };

  const handleAttemptClose = () => {
    if (dirty && !window.confirm("Discard unsaved changes?")) return;
    onClose();
  };

  const dayEntries = draft.weeks?.[String(editWeek)]?.[String(editDay)] || [];
  const isEditingActive = selectedId === activeProgram;

  const updateDayEntries = (weekNum, dayNum, updater) => {
    setDraft((prev) => {
      const wKey = String(weekNum);
      const dKey = String(dayNum);
      const cur = prev.weeks?.[wKey]?.[dKey] || [];
      const nextList = typeof updater === "function" ? updater(cur) : updater;
      return {
        ...prev,
        weeks: {
          ...prev.weeks,
          [wKey]: { ...(prev.weeks?.[wKey] || {}), [dKey]: nextList },
        },
      };
    });
    setDirty(true);
  };

  const moveEntry = (idx, delta) => {
    const target = idx + delta;
    if (target < 0 || target >= dayEntries.length) return;
    updateDayEntries(editWeek, editDay, (cur) => {
      const copy = cur.slice();
      const [item] = copy.splice(idx, 1);
      copy.splice(target, 0, item);
      return copy;
    });
    setEditingIdx(null);
  };

  const duplicateEntry = (idx) => {
    updateDayEntries(editWeek, editDay, (cur) => {
      const copy = cur.slice();
      const dup = { ...deepClone(cur[idx]), _origIdx: null };
      copy.splice(idx + 1, 0, dup);
      return copy;
    });
  };

  const deleteEntry = (idx) => {
    const item = dayEntries[idx];
    if (isEditingActive && item?._origIdx != null && hasSlotLoggedData(allSessions[`${editWeek}:${editDay}`], item._origIdx)) {
      if (!window.confirm(`"${item.exercise}" already has logged weights or checked sets in Week ${editWeek} Day ${editDay}. Removing it will erase that logged data for this exercise on save. Continue?`)) {
        return;
      }
    }
    updateDayEntries(editWeek, editDay, (cur) => cur.filter((_, i) => i !== idx));
    if (editingIdx === idx) setEditingIdx(null);
  };

  const clearDay = () => {
    if (dayEntries.length === 0) return;
    const sess = allSessions[`${editWeek}:${editDay}`];
    const hasAnyLogged =
      isEditingActive &&
      dayEntries.some((item) => item?._origIdx != null && hasSlotLoggedData(sess, item._origIdx));
    const msg = hasAnyLogged
      ? `Week ${editWeek} Day ${editDay} has logged workout data. Clearing all exercises will turn it into a Rest Day and remove those logged sets on save. Continue?`
      : `Clear all ${dayEntries.length} exercise(s) in Week ${editWeek} Day ${editDay} and make it a Rest Day?`;
    if (!window.confirm(msg)) return;
    updateDayEntries(editWeek, editDay, []);
    setEditingIdx(null);
    setBulkMode(null);
  };

  const openBulkCopy = (mode) => {
    if (bulkMode === mode) {
      setBulkMode(null);
      return;
    }
    const remaining = new Set();
    for (let w = editWeek + 1; w <= draft.weeksCount; w++) remaining.add(w);
    setBulkTargets(remaining);
    setBulkMode(mode);
  };

  const applyBulkCopy = () => {
    const targets = Array.from(bulkTargets).filter((w) => w !== editWeek && w >= 1 && w <= draft.weeksCount);
    if (targets.length === 0) return;

    if (isEditingActive) {
      const loggedConflicts = targets.filter((w) => {
        if (bulkMode === "day") {
          const s = allSessions[`${w}:${editDay}`];
          return s && (Object.keys(s.logs || {}).length > 0 || Object.keys(s.completion || {}).length > 0);
        }
        return Array.from({ length: draft.daysPerWeek }, (_, i) => i + 1).some((d) => {
          const s = allSessions[`${w}:${d}`];
          return s && (Object.keys(s.logs || {}).length > 0 || Object.keys(s.completion || {}).length > 0);
        });
      });
      if (loggedConflicts.length > 0) {
        if (!window.confirm(`Week(s) ${loggedConflicts.join(", ")} already have logged workout data. Overwriting their exercises may reset logged indices on those days. Continue?`)) {
          return;
        }
      }
    }

    setDraft((prev) => {
      const nextWeeks = { ...prev.weeks };
      targets.forEach((w) => {
        const wKey = String(w);
        if (bulkMode === "day") {
          const cloned = (prev.weeks?.[String(editWeek)]?.[String(editDay)] || []).map((e) => ({ ...deepClone(e), _origIdx: null }));
          nextWeeks[wKey] = { ...(nextWeeks[wKey] || {}), [String(editDay)]: cloned };
        } else if (bulkMode === "week") {
          const clonedWeek = {};
          for (let d = 1; d <= prev.daysPerWeek; d++) {
            const dKey = String(d);
            clonedWeek[dKey] = (prev.weeks?.[String(editWeek)]?.[dKey] || []).map((e) => ({ ...deepClone(e), _origIdx: null }));
          }
          nextWeeks[wKey] = clonedWeek;
        }
      });
      return { ...prev, weeks: nextWeeks };
    });
    setDirty(true);
    setBulkMode(null);
  };

  const handleSave = (activateAfter = false) => {
    const cleanDef = stripDraftForSave(draft);
    const remapped = remapProgramSessions(allSessions, draft, selectedId, activeProgram);
    onSaveProgram(cleanDef, remapped, activateAfter);
    setDraft(initProgramDraft(buildProgramMeta(cleanDef, cleanDef.isBuiltin)));
    setDirty(false);
    if (activateAfter) onClose();
  };

  const handleCreateProgram = () => {
    const title = newTitle.trim() || "Custom Program";
    const eyebrow = newEyebrow.trim() || "Custom Program";
    const weeksCount = Math.max(1, Math.min(24, Math.round(Number(newWeeks) || 8)));
    const daysPerWeek = Math.max(1, Math.min(7, Math.round(Number(newDays) || 4)));
    const id = `custom_${Date.now()}`;
    const weeks = {};
    const weekPhases = {};
    let trainingMaxes = { maxes: { squat: 100, bench: 100, deadlift: 100 }, round_to: 5 };

    if (newMode === "clone") {
      const src = getProgramMeta(cloneSourceId, programRegistry);
      trainingMaxes = deepClone(src.trainingMaxes || trainingMaxes);
      for (let w = 1; w <= weeksCount; w++) {
        weeks[String(w)] = {};
        if (src.weekPhases?.[String(w)]) weekPhases[String(w)] = src.weekPhases[String(w)];
        for (let d = 1; d <= daysPerWeek; d++) {
          weeks[String(w)][String(d)] = deepClone(src.getEntries(w, d) || []);
        }
      }
    } else {
      for (let w = 1; w <= weeksCount; w++) {
        weeks[String(w)] = {};
        for (let d = 1; d <= daysPerWeek; d++) weeks[String(w)][String(d)] = [];
      }
    }

    const newDef = {
      id,
      eyebrow,
      title,
      shortLabel: title.slice(0, 18),
      archiveDefault: `${eyebrow} ${title}`,
      isBuiltin: false,
      weeksCount,
      daysPerWeek,
      hasTaper: false,
      trainingMaxes,
      weekPhases,
      weeks,
    };
    onCreateCustomProgram(newDef);
    setSelectedId(id);
    setDraft(initProgramDraft(buildProgramMeta(newDef, false)));
    setDirty(false);
    setEditWeek(1);
    setEditDay(1);
    setShowCreatePanel(false);
    setNewTitle("");
  };

  const handleStructureChange = (nextWeeksCount, nextDaysPerWeek) => {
    const wc = Math.max(1, Math.min(24, Math.round(Number(nextWeeksCount) || 1)));
    const dc = Math.max(1, Math.min(7, Math.round(Number(nextDaysPerWeek) || 1)));
    setDraft((prev) => {
      const nextWeeks = { ...prev.weeks };
      for (let w = 1; w <= wc; w++) {
        if (!nextWeeks[String(w)]) nextWeeks[String(w)] = {};
        for (let d = 1; d <= dc; d++) {
          if (!nextWeeks[String(w)][String(d)]) nextWeeks[String(w)][String(d)] = [];
        }
      }
      return { ...prev, weeksCount: wc, daysPerWeek: dc, weeks: nextWeeks };
    });
    if (editWeek > wc) setEditWeek(wc);
    if (editDay > dc) setEditDay(dc);
    setDirty(true);
  };

  return (
    <div
      onClick={handleAttemptClose}
      style={{ position: "fixed", inset: 0, zIndex: 90, background: "rgba(10,9,8,0.82)", display: "flex", alignItems: "center", justifyContent: "center", padding: 10, boxSizing: "border-box" }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--cb-surface)",
          border: "1px solid var(--cb-border-strong)",
          borderRadius: 10,
          width: "100%",
          maxWidth: 680,
          maxHeight: "100%",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxShadow: "0 24px 60px rgba(0,0,0,0.75)",
        }}
      >
        {/* Header */}
        <div style={{ flexShrink: 0, padding: "14px 18px 12px", borderBottom: "1px solid var(--cb-border)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.2em", color: "var(--cb-rust)" }}>
              Program Management
            </div>
            <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 20, fontWeight: 700, color: "var(--cb-text-primary)" }}>
              Program Editor
            </div>
          </div>
          <button
            onClick={handleAttemptClose}
            aria-label="Close program editor"
            style={{ width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", background: "transparent", border: "none", color: "var(--cb-text-faint)", fontSize: 22, lineHeight: 1, cursor: "pointer" }}
          >
            ×
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="cb-scroll-pane" style={{ flex: 1, minHeight: 0, overflowY: "auto", WebkitOverflowScrolling: "touch", padding: "14px 16px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Program Picker + Actions */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
            <select
              value={selectedId}
              onChange={(e) => handleSelectProgram(e.target.value)}
              style={{ flex: "1 1 200px", padding: "9px 10px", background: "var(--cb-bg)", border: "1px solid var(--cb-border-strong)", borderRadius: 5, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }}
            >
              {programList.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.eyebrow} — {p.title}{p.id === activeProgram ? " ★" : ""}{p.isOverridden ? " (Edited)" : !p.isBuiltin ? " (Custom)" : ""}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => { setShowCreatePanel((v) => !v); setShowMetaEdit(false); }}
              style={{ padding: "9px 12px", background: showCreatePanel ? "var(--cb-accent)" : "transparent", border: "1px solid var(--cb-accent)", borderRadius: 5, color: showCreatePanel ? "var(--cb-text-on-accent)" : "var(--cb-accent)", fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: 12, textTransform: "uppercase", cursor: "pointer" }}
            >
              + New / Clone
            </button>
            <button
              type="button"
              onClick={() => { setShowMetaEdit((v) => !v); setShowCreatePanel(false); }}
              style={{ padding: "9px 12px", background: showMetaEdit ? "var(--cb-surface-2)" : "transparent", border: "1px solid var(--cb-border-strong)", borderRadius: 5, color: "var(--cb-text-secondary)", fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: 12, textTransform: "uppercase", cursor: "pointer" }}
            >
              Program Info
            </button>
          </div>

          {/* New / Clone Panel */}
          {showCreatePanel && (
            <div style={{ background: "var(--cb-bg)", border: "1px solid var(--cb-accent)", borderRadius: 8, padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 13, fontWeight: 700, textTransform: "uppercase", color: "var(--cb-accent)" }}>
                Create New Custom Program
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                {[
                  { key: "clone", label: "Clone Existing Program" },
                  { key: "blank", label: "Start From Blank" },
                ].map((m) => (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setNewMode(m.key)}
                    style={{ flex: 1, padding: "8px", borderRadius: 4, border: `1px solid ${newMode === m.key ? "var(--cb-accent)" : "var(--cb-border-strong)"}`, background: newMode === m.key ? "var(--cb-accent)" : "transparent", color: newMode === m.key ? "var(--cb-text-on-accent)" : "var(--cb-text-muted)", fontFamily: "'Oswald', sans-serif", fontSize: 11, fontWeight: 600, textTransform: "uppercase", cursor: "pointer" }}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              {newMode === "clone" && (
                <div>
                  <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Template to clone</div>
                  <select
                    value={cloneSourceId}
                    onChange={(e) => {
                      const src = getProgramMeta(e.target.value, programRegistry);
                      setCloneSourceId(e.target.value);
                      setNewWeeks(String(src.weeksCount));
                      setNewDays(String(src.daysList.length));
                    }}
                    style={{ width: "100%", padding: "8px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 12 }}
                  >
                    {programList.map((p) => (
                      <option key={p.id} value={p.id}>{p.eyebrow} — {p.title}</option>
                    ))}
                  </select>
                </div>
              )}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <div>
                  <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Program Title</div>
                  <input type="text" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="e.g. 8-Week Peaking" style={{ width: "100%", padding: "8px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 12 }} />
                </div>
                <div>
                  <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Header Eyebrow</div>
                  <input type="text" value={newEyebrow} onChange={(e) => setNewEyebrow(e.target.value)} placeholder="Custom Program" style={{ width: "100%", padding: "8px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 12 }} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <div>
                  <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Weeks (1–24)</div>
                  <input type="number" min={1} max={24} value={newWeeks} onChange={(e) => setNewWeeks(e.target.value)} style={{ width: "100%", padding: "8px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }} />
                </div>
                <div>
                  <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Days / Week (1–7)</div>
                  <input type="number" min={1} max={7} value={newDays} onChange={(e) => setNewDays(e.target.value)} style={{ width: "100%", padding: "8px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }} />
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button type="button" onClick={() => setShowCreatePanel(false)} style={{ flex: 1, padding: "9px 0", background: "transparent", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-muted)", fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: 12, textTransform: "uppercase", cursor: "pointer" }}>
                  Cancel
                </button>
                <button type="button" onClick={handleCreateProgram} style={{ flex: 1, padding: "9px 0", background: "var(--cb-accent)", border: "none", borderRadius: 4, color: "var(--cb-text-on-accent)", fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 12, textTransform: "uppercase", cursor: "pointer" }}>
                  Create Program
                </button>
              </div>
            </div>
          )}

          {/* Program Metadata / Reset / Delete Panel */}
          {showMetaEdit && (
            <div style={{ background: "var(--cb-bg)", border: "1px solid var(--cb-border-strong)", borderRadius: 8, padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <div>
                  <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Program Title</div>
                  <input type="text" value={draft.title} onChange={(e) => { setDraft((p) => ({ ...p, title: e.target.value })); setDirty(true); }} style={{ width: "100%", padding: "8px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 12 }} />
                </div>
                <div>
                  <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Header Eyebrow</div>
                  <input type="text" value={draft.eyebrow} onChange={(e) => { setDraft((p) => ({ ...p, eyebrow: e.target.value })); setDirty(true); }} style={{ width: "100%", padding: "8px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 12 }} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <div>
                  <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Weeks (1–24)</div>
                  <input type="number" min={1} max={24} value={draft.weeksCount} onChange={(e) => handleStructureChange(e.target.value, draft.daysPerWeek)} style={{ width: "100%", padding: "8px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }} />
                </div>
                <div>
                  <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", color: "var(--cb-text-faint)", marginBottom: 4 }}>Days / Week (1–7)</div>
                  <input type="number" min={1} max={7} value={draft.daysPerWeek} onChange={(e) => handleStructureChange(draft.weeksCount, e.target.value)} style={{ width: "100%", padding: "8px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }} />
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {draft.isBuiltin ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (!window.confirm(`Reset "${draft.title}" back to the built-in default template? Your custom edits to its workouts will be cleared.`)) return;
                      onResetBuiltin(selectedId);
                      setDraft(initProgramDraft(buildProgramMeta(BUILTIN_PROGRAM_DEFS[selectedId], false)));
                      setDirty(false);
                      setShowMetaEdit(false);
                    }}
                    style={{ padding: "8px 12px", background: "transparent", border: "1px solid var(--cb-rust)", borderRadius: 4, color: "var(--cb-rust)", fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: 11, textTransform: "uppercase", cursor: "pointer" }}
                  >
                    Reset to Built-in Default
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (!window.confirm(`Delete custom program "${draft.title}"?${selectedId === activeProgram ? "\n\nThis is currently active — switching back to CBB 16-Week." : ""}`)) return;
                      onDeleteCustomProgram(selectedId);
                      loadProgramIntoDraft("cbb_v1");
                    }}
                    style={{ padding: "8px 12px", background: "transparent", border: "1px solid var(--cb-rust)", borderRadius: 4, color: "var(--cb-rust)", fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: 11, textTransform: "uppercase", cursor: "pointer" }}
                  >
                    Delete Custom Program
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Week Navigator */}
          <div>
            <div style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--cb-text-faint)", marginBottom: 6 }}>
              Week {draft.hasTaper && editWeek === 16 ? "16 (Taper)" : editWeek}
            </div>
            <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
              {Array.from({ length: draft.weeksCount }, (_, i) => i + 1).map((w) => {
                const active = w === editWeek;
                return (
                  <button
                    key={w}
                    type="button"
                    onClick={() => { setEditWeek(w); setEditingIdx(null); setBulkMode(null); }}
                    style={{
                      padding: "6px 9px",
                      borderRadius: 4,
                      border: `1px solid ${active ? "var(--cb-rust)" : "var(--cb-border-strong)"}`,
                      background: active ? "var(--cb-rust)" : "var(--cb-bg)",
                      color: active ? "var(--cb-text-on-accent)" : "var(--cb-text-muted)",
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: 11,
                      fontWeight: active ? 700 : 500,
                      cursor: "pointer",
                    }}
                  >
                    {draft.hasTaper && w === 16 ? "W16·T" : `W${w}`}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Day Navigator */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, marginBottom: 6 }}>
              <span style={{ fontSize: 10, fontFamily: "'Oswald', sans-serif", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--cb-text-faint)" }}>
                Day (empty days are treated as Rest Days)
              </span>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={() => openBulkCopy("day")}
                  style={{ padding: "5px 9px", background: bulkMode === "day" ? "var(--cb-blue)" : "transparent", border: "1px solid var(--cb-blue)", borderRadius: 4, color: bulkMode === "day" ? "#fff" : "var(--cb-blue)", fontFamily: "'Oswald', sans-serif", fontSize: 11, fontWeight: 600, textTransform: "uppercase", cursor: "pointer" }}
                >
                  Copy Day to Weeks…
                </button>
                <button
                  type="button"
                  onClick={() => openBulkCopy("week")}
                  style={{ padding: "5px 9px", background: bulkMode === "week" ? "var(--cb-blue)" : "transparent", border: "1px solid var(--cb-blue)", borderRadius: 4, color: bulkMode === "week" ? "#fff" : "var(--cb-blue)", fontFamily: "'Oswald', sans-serif", fontSize: 11, fontWeight: 600, textTransform: "uppercase", cursor: "pointer" }}
                >
                  Copy Week to…
                </button>
                {dayEntries.length > 0 && (
                  <button
                    type="button"
                    onClick={clearDay}
                    style={{ padding: "5px 9px", background: "transparent", border: "1px solid var(--cb-rust)", borderRadius: 4, color: "var(--cb-rust)", fontFamily: "'Oswald', sans-serif", fontSize: 11, fontWeight: 600, textTransform: "uppercase", cursor: "pointer" }}
                  >
                    Clear Day
                  </button>
                )}
              </div>
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {Array.from({ length: draft.daysPerWeek }, (_, i) => i + 1).map((d) => {
                const count = (draft.weeks?.[String(editWeek)]?.[String(d)] || []).length;
                const active = d === editDay;
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => { setEditDay(d); setEditingIdx(null); }}
                    style={{
                      padding: "7px 11px",
                      borderRadius: 4,
                      border: `1px solid ${active ? "var(--cb-accent)" : "var(--cb-border-strong)"}`,
                      background: active ? "var(--cb-accent)" : "var(--cb-bg)",
                      color: active ? "var(--cb-text-on-accent)" : count === 0 ? "var(--cb-text-faint)" : "var(--cb-text-secondary)",
                      fontFamily: "'Oswald', sans-serif",
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    D{d} <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, opacity: 0.85 }}>({count === 0 ? "Rest" : count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bulk Copy Picker */}
          {bulkMode && (
            <div style={{ background: "var(--cb-bg)", border: "1px solid var(--cb-blue)", borderRadius: 8, padding: 12, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: 12, fontWeight: 700, textTransform: "uppercase", color: "var(--cb-blue)" }}>
                  {bulkMode === "day" ? `Copy W${editWeek} Day ${editDay} to target weeks:` : `Copy all of Week ${editWeek} to target weeks:`}
                </span>
                <button type="button" onClick={() => setBulkMode(null)} style={{ background: "transparent", border: "none", color: "var(--cb-text-faint)", fontSize: 18, cursor: "pointer", lineHeight: 1 }}>×</button>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={() => {
                    const s = new Set();
                    for (let w = editWeek + 1; w <= draft.weeksCount; w++) s.add(w);
                    setBulkTargets(s);
                  }}
                  style={{ padding: "4px 8px", borderRadius: 3, border: "1px solid var(--cb-border-strong)", background: "transparent", color: "var(--cb-text-muted)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, cursor: "pointer" }}
                >
                  Remaining
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const s = new Set();
                    for (let w = 1; w <= draft.weeksCount; w++) if (w !== editWeek) s.add(w);
                    setBulkTargets(s);
                  }}
                  style={{ padding: "4px 8px", borderRadius: 3, border: "1px solid var(--cb-border-strong)", background: "transparent", color: "var(--cb-text-muted)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, cursor: "pointer" }}
                >
                  All Weeks
                </button>
                <button
                  type="button"
                  onClick={() => setBulkTargets(new Set())}
                  style={{ padding: "4px 8px", borderRadius: 3, border: "1px solid var(--cb-border-strong)", background: "transparent", color: "var(--cb-text-muted)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, cursor: "pointer" }}
                >
                  Clear
                </button>
              </div>
              <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                {Array.from({ length: draft.weeksCount }, (_, i) => i + 1).map((w) => {
                  const isSource = w === editWeek;
                  const checked = bulkTargets.has(w);
                  return (
                    <button
                      key={w}
                      type="button"
                      disabled={isSource}
                      onClick={() => setBulkTargets((prev) => {
                        const n = new Set(prev);
                        if (n.has(w)) n.delete(w); else n.add(w);
                        return n;
                      })}
                      style={{
                        padding: "5px 8px",
                        borderRadius: 4,
                        border: `1px solid ${isSource ? "var(--cb-border)" : checked ? "var(--cb-blue)" : "var(--cb-border-strong)"}`,
                        background: checked ? "var(--cb-blue)" : "transparent",
                        color: isSource ? "var(--cb-border-strong)" : checked ? "#fff" : "var(--cb-text-muted)",
                        fontFamily: "'IBM Plex Mono', monospace",
                        fontSize: 11,
                        cursor: isSource ? "default" : "pointer",
                      }}
                    >
                      W{w}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={applyBulkCopy}
                disabled={bulkTargets.size === 0}
                style={{ alignSelf: "flex-start", padding: "8px 14px", background: "var(--cb-blue)", border: "none", borderRadius: 4, color: "#fff", fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 11, textTransform: "uppercase", cursor: bulkTargets.size ? "pointer" : "default", opacity: bulkTargets.size ? 1 : 0.5 }}
              >
                Apply Copy ({bulkTargets.size} {bulkTargets.size === 1 ? "week" : "weeks"})
              </button>
            </div>
          )}

          {/* Exercise List for Selected Week + Day */}
          <div
            className="cb-scroll-pane"
            style={{
              border: "1px solid var(--cb-border)",
              borderRadius: 6,
              background: "var(--cb-bg)",
              maxHeight: editingIdx != null ? "none" : "min(44vh, 340px)",
              overflowY: editingIdx != null ? "visible" : "auto",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {dayEntries.length === 0 ? (
              <div style={{ padding: 24, textAlign: "center", color: "var(--cb-text-faint)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 12 }}>
                Rest day — no exercises scheduled for Week {editWeek} Day {editDay}.
              </div>
            ) : (
              dayEntries.map((entry, idx) => {
                const isLogged = isEditingActive && entry._origIdx != null && hasSlotLoggedData(allSessions[`${editWeek}:${editDay}`], entry._origIdx);
                return (
                  <div key={idx} style={{ padding: "10px 12px", borderBottom: idx < dayEntries.length - 1 ? "1px solid var(--cb-border)" : "none" }}>
                    {editingIdx === idx ? (
                      <ProgramExerciseForm
                        initialEntry={entry}
                        knownExercises={knownExercises}
                        customDescriptions={customDescriptions}
                        onSave={(updatedEntry, desc) => {
                          updateDayEntries(editWeek, editDay, (cur) => cur.map((e, i) => (i === idx ? updatedEntry : e)));
                          if (desc !== (customDescriptions?.[updatedEntry.exercise] ?? EXERCISE_DESCRIPTIONS[updatedEntry.exercise] ?? "")) {
                            onSaveDescription(updatedEntry.exercise, desc);
                          }
                          setEditingIdx(null);
                        }}
                        onCancel={() => setEditingIdx(null)}
                      />
                    ) : (
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                        <div style={{ minWidth: 0, flex: "1 1 200px" }}>
                          <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
                            <LiftBadge lift={resolveLift(entry)} />
                            <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: 14, fontWeight: 500, color: "var(--cb-text-primary)" }}>{entry.exercise}</span>
                            {isLogged && (
                              <span style={{ fontSize: 9, fontFamily: "'IBM Plex Mono', monospace", color: "var(--cb-green-light)", border: "1px solid var(--cb-green-light)", borderRadius: 3, padding: "0 5px" }}>
                                Logged
                              </span>
                            )}
                          </div>
                          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "var(--cb-text-muted)", marginTop: 3 }}>
                            {formatEntrySummary(entry)}
                          </div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 4, flexShrink: 0 }}>
                          <button type="button" onClick={() => moveEntry(idx, -1)} disabled={idx === 0} title="Move up" style={{ padding: "5px 8px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: idx === 0 ? "var(--cb-border-strong)" : "var(--cb-text-secondary)", fontSize: 12, cursor: idx === 0 ? "default" : "pointer" }}>↑</button>
                          <button type="button" onClick={() => moveEntry(idx, 1)} disabled={idx === dayEntries.length - 1} title="Move down" style={{ padding: "5px 8px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: idx === dayEntries.length - 1 ? "var(--cb-border-strong)" : "var(--cb-text-secondary)", fontSize: 12, cursor: idx === dayEntries.length - 1 ? "default" : "pointer" }}>↓</button>
                          <button type="button" onClick={() => setEditingIdx(idx)} style={{ padding: "5px 9px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-secondary)", fontFamily: "'Oswald', sans-serif", fontSize: 11, textTransform: "uppercase", cursor: "pointer" }}>Edit</button>
                          <button type="button" onClick={() => duplicateEntry(idx)} title="Duplicate" style={{ padding: "5px 8px", background: "var(--cb-surface)", border: "1px solid var(--cb-border-strong)", borderRadius: 4, color: "var(--cb-text-muted)", fontFamily: "'Oswald', sans-serif", fontSize: 11, textTransform: "uppercase", cursor: "pointer" }}>Dup</button>
                          <button type="button" onClick={() => deleteEntry(idx)} title="Remove" style={{ padding: "5px 8px", background: "transparent", border: "1px solid var(--cb-rust)", borderRadius: 4, color: "var(--cb-rust)", fontSize: 12, cursor: "pointer" }}>×</button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {editingIdx === "new" ? (
            <ProgramExerciseForm
              initialEntry={null}
              knownExercises={knownExercises}
              customDescriptions={customDescriptions}
              onSave={(newEntry, desc) => {
                updateDayEntries(editWeek, editDay, (cur) => [...cur, newEntry]);
                if (desc !== (customDescriptions?.[newEntry.exercise] ?? EXERCISE_DESCRIPTIONS[newEntry.exercise] ?? "")) {
                  onSaveDescription(newEntry.exercise, desc);
                }
                setEditingIdx(null);
              }}
              onCancel={() => setEditingIdx(null)}
            />
          ) : (
            <button
              type="button"
              onClick={() => setEditingIdx("new")}
              style={{ alignSelf: "flex-start", padding: "9px 14px", background: "transparent", border: "1px dashed var(--cb-accent)", borderRadius: 5, color: "var(--cb-accent)", fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.05em", cursor: "pointer" }}
            >
              + Add Exercise to W{editWeek} D{editDay}
            </button>
          )}
          </div>
        </div>

        {/* Footer */}
        <div style={{ flexShrink: 0, padding: "12px 16px calc(14px + env(safe-area-inset-bottom, 0px))", borderTop: "1px solid var(--cb-border)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: dirty ? "var(--cb-gold)" : "var(--cb-text-faint)" }}>
            {dirty ? "Unsaved changes" : "All changes saved"}
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button type="button" onClick={handleAttemptClose} style={{ padding: "10px 14px", background: "transparent", border: "1px solid var(--cb-border-strong)", borderRadius: 5, color: "var(--cb-text-muted)", fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: 12, textTransform: "uppercase", cursor: "pointer" }}>
              Close
            </button>
            {selectedId !== activeProgram && (
              <button type="button" onClick={() => handleSave(true)} style={{ padding: "10px 14px", background: "transparent", border: "1px solid var(--cb-accent)", borderRadius: 5, color: "var(--cb-accent)", fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: 12, textTransform: "uppercase", cursor: "pointer" }}>
                Save &amp; Switch Active
              </button>
            )}
            <button
              type="button"
              onClick={() => handleSave(false)}
              disabled={!dirty}
              style={{ padding: "10px 18px", background: "var(--cb-accent)", border: "none", borderRadius: 5, color: "var(--cb-text-on-accent)", fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 12, textTransform: "uppercase", cursor: dirty ? "pointer" : "default", opacity: dirty ? 1 : 0.45 }}
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsPanel({ maxesLb, roundToLb, roundToKg, unit, barType, startDate, theme, timerNotifications, onChange, open, onClose, onExportBackup, onImportFile, onArchive, activeProgram, onSwitchProgram, programRegistry, onOpenProgramEditor }) {
  const fileInputRef = useRef(null);
  if (!open) return null;
  const notifSupported = typeof Notification !== "undefined";
  const notifDenied = notifSupported && Notification.permission === "denied";
  const programList = Object.values(programRegistry || PROGRAMS);
  const displayMax = (lift) => {
    const raw = maxesLb[lift];
    if (raw == null || raw === "") return "";
    return unit === "kg" ? Math.round(lbToKg(raw) * 10) / 10 : raw;
  };
  return (
    <div
      className="cb-settings-panel"
      style={{
        position: "absolute",
        top: "100%",
        right: 0,
        marginTop: 8,
        background: "var(--cb-surface-2)",
        border: "1px solid var(--cb-border-strong)",
        borderRadius: 6,
        width: 290,
        zIndex: 20,
        boxShadow: "0 12px 30px rgba(0,0,0,0.5)",
        display: "flex",
        flexDirection: "column",
        maxHeight: "min(80vh, 560px)",
      }}
    >
      <div className="cb-scroll-pane" style={{ flex: 1, overflowY: "auto", padding: 18 }}>
      {/* ---- Program Selector ---- */}
      <div style={{ marginBottom: 14, paddingBottom: 12, borderBottom: "1px solid var(--cb-border-strong)" }}>
        <label style={{ fontFamily: "'Oswald', sans-serif", fontSize: 13, color: "var(--cb-text-muted)", display: "block", marginBottom: 8 }}>Active Program</label>
        <select
          value={activeProgram}
          onChange={(e) => {
            if (e.target.value !== activeProgram && onSwitchProgram) onSwitchProgram(e.target.value);
          }}
          style={{
            width: "100%",
            padding: "8px 10px",
            background: "var(--cb-bg)",
            border: "1px solid var(--cb-border-strong)",
            borderRadius: 4,
            color: "var(--cb-text-primary)",
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 12,
          }}
        >
          {programList.map((p) => (
            <option key={p.id} value={p.id}>
              {p.shortLabel || p.title}{p.isOverridden ? " (Edited)" : !p.isBuiltin ? " (Custom)" : ""}
            </option>
          ))}
        </select>
        {onOpenProgramEditor && (
          <button
            onClick={() => {
              onClose();
              onOpenProgramEditor();
            }}
            style={{
              marginTop: 8,
              width: "100%",
              padding: "9px 0",
              background: "transparent",
              border: "1px solid var(--cb-accent)",
              borderRadius: 4,
              color: "var(--cb-accent)",
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 600,
              fontSize: 11,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              cursor: "pointer",
            }}
          >
            Edit / Manage Programs…
          </button>
        )}
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14, paddingBottom: 12, borderBottom: "1px solid var(--cb-border-strong)" }}>
        <label style={{ fontFamily: "'Oswald', sans-serif", fontSize: 13, color: "var(--cb-text-muted)" }}>Theme</label>
        <div style={{ display: "flex", border: "1px solid var(--cb-border-strong)", borderRadius: 3, overflow: "hidden" }}>
          {[
            { key: "dark", label: "Dark" },
            { key: "light", label: "Light" },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => onChange({ theme: t.key })}
              style={{
                padding: "10px 16px",
                fontSize: 12,
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 600,
                background: theme === t.key ? "var(--cb-accent)" : "transparent",
                color: theme === t.key ? "var(--cb-text-on-accent)" : "var(--cb-text-muted-2)",
                border: "none",
                cursor: "pointer",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 13, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--cb-text-muted-2)" }}>
          Training Maxes
        </div>
        <div style={{ display: "flex", border: "1px solid var(--cb-border-strong)", borderRadius: 3, overflow: "hidden" }}>
          {["lb", "kg"].map((u) => (
            <button
              key={u}
              onClick={() => onChange({ unit: u })}
              style={{
                padding: "10px 16px",
                fontSize: 12,
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 600,
                background: unit === u ? "var(--cb-accent)" : "transparent",
                color: unit === u ? "var(--cb-text-on-accent)" : "var(--cb-text-muted-2)",
                border: "none",
                cursor: "pointer",
              }}
            >
              {u.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
      {["squat", "bench", "deadlift"].map((lift) => (
        <div key={lift} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
          <label style={{ display: "flex", alignItems: "center", fontFamily: "'Oswald', sans-serif", fontSize: 14, color: "var(--cb-accent)", textTransform: "capitalize" }}>
            <LiftBadge lift={lift} />
            {lift}
          </label>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <input
              type="number"
              min={0}
              value={displayMax(lift)}
              onChange={(e) => {
                let v = e.target.value === "" ? "" : Number(e.target.value);
                if (v !== "" && v < 0) v = 0;
                const lb = v === "" ? "" : unit === "kg" ? kgToLb(v) : v;
                onChange({ maxesLb: { ...maxesLb, [lift]: lb } });
              }}
              style={{
                width: 70,
                padding: "5px 8px",
                background: "var(--cb-bg)",
                border: "1px solid var(--cb-border-strong)",
                borderRadius: 3,
                color: "var(--cb-text-primary)",
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 14,
                textAlign: "right",
              }}
            />
            <span style={{ fontSize: 11, color: "var(--cb-text-faint)", fontFamily: "'IBM Plex Mono', monospace" }}>{unitLabel(unit)}</span>
          </div>
        </div>
      ))}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 14, paddingTop: 12, borderTop: "1px solid var(--cb-border-strong)" }}>
        <label style={{ fontFamily: "'Oswald', sans-serif", fontSize: 13, color: "var(--cb-text-muted)" }}>Round to</label>
        {unit === "lb" ? (
          <select
            value={roundToLb}
            onChange={(e) => onChange({ roundToLb: Number(e.target.value) })}
            style={{ background: "var(--cb-bg)", border: "1px solid var(--cb-border-strong)", borderRadius: 3, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, padding: "4px 6px" }}
          >
            <option value={5}>5 lb</option>
            <option value={2.5}>2.5 lb</option>
            <option value={1}>1 lb</option>
          </select>
        ) : (
          <select
            value={roundToKg}
            onChange={(e) => onChange({ roundToKg: Number(e.target.value) })}
            style={{ background: "var(--cb-bg)", border: "1px solid var(--cb-border-strong)", borderRadius: 3, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, padding: "4px 6px" }}
          >
            <option value={2.5}>2.5 kg</option>
            <option value={1.25}>1.25 kg</option>
            <option value={0.5}>0.5 kg</option>
          </select>
        )}
      </div>
      <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid var(--cb-border-strong)" }}>
        <label style={{ fontFamily: "'Oswald', sans-serif", fontSize: 13, color: "var(--cb-text-muted)", display: "block", marginBottom: 6 }}>Bar weight</label>
        <select
          value={barType}
          onChange={(e) => onChange({ barType: e.target.value })}
          style={{ width: "100%", padding: "6px 8px", background: "var(--cb-bg)", border: "1px solid var(--cb-border-strong)", borderRadius: 3, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }}
        >
          {Object.entries(BAR_PRESETS).map(([key, preset]) => (
            <option key={key} value={key}>
              {preset.label}
            </option>
          ))}
        </select>
        <div style={{ fontSize: 11, color: "var(--cb-text-faint)", marginTop: 4 }}>Used to work out the plates-per-side breakdown.</div>
      </div>
      <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid var(--cb-border-strong)" }}>
        <label style={{ fontFamily: "'Oswald', sans-serif", fontSize: 13, color: "var(--cb-text-muted)", display: "block", marginBottom: 6 }}>Program start date</label>
        <input
          type="date"
          value={startDate || ""}
          onChange={(e) => onChange({ startDate: e.target.value })}
          style={{ width: "100%", padding: "6px 8px", background: "var(--cb-bg)", border: "1px solid var(--cb-border-strong)", borderRadius: 3, color: "var(--cb-text-primary)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }}
        />
        <div style={{ fontSize: 11, color: "var(--cb-text-faint)", marginTop: 4 }}>Used by "Jump to Today" — assumes Week 1 Day 1 starts this week.</div>
      </div>
      <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid var(--cb-border-strong)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
          <label style={{ fontFamily: "'Oswald', sans-serif", fontSize: 13, color: "var(--cb-text-muted)" }}>Rest timer alerts</label>
          <div style={{ display: "flex", border: "1px solid var(--cb-border-strong)", borderRadius: 3, overflow: "hidden" }}>
            {[
              { key: false, label: "Off" },
              { key: true, label: "On" },
            ].map((opt) => {
              const active = !!timerNotifications === opt.key && (!opt.key || !notifDenied);
              return (
                <button
                  key={String(opt.key)}
                  disabled={opt.key && !notifSupported}
                  onClick={async () => {
                    if (!opt.key) {
                      onChange({ timerNotifications: false });
                      return;
                    }
                    if (!notifSupported) return;
                    if (Notification.permission === "granted") {
                      onChange({ timerNotifications: true });
                    } else if (Notification.permission === "default") {
                      try {
                        const perm = await Notification.requestPermission();
                        onChange({ timerNotifications: perm === "granted" });
                      } catch (e) {
                        onChange({ timerNotifications: false });
                      }
                    } else {
                      onChange({ timerNotifications: false });
                    }
                  }}
                  style={{
                    padding: "8px 14px",
                    fontSize: 11,
                    fontFamily: "'Oswald', sans-serif",
                    fontWeight: 600,
                    background: active ? "var(--cb-accent)" : "transparent",
                    color: active ? "var(--cb-text-on-accent)" : "var(--cb-text-muted-2)",
                    border: "none",
                    cursor: opt.key && !notifSupported ? "default" : "pointer",
                    opacity: opt.key && !notifSupported ? 0.45 : 1,
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
        <div style={{ fontSize: 11, color: notifDenied ? "var(--cb-rust)" : "var(--cb-text-faint)", marginTop: 6 }}>
          {!notifSupported
            ? "Browser notifications aren't supported here — vibration & screen alerts still run when returning."
            : notifDenied
            ? "Notifications are blocked in your browser's site settings."
            : "Browser notification + vibration when rest ends in another tab/window (iOS pauses background web tabs)."}
        </div>
      </div>
      <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid var(--cb-border-strong)" }}>
        <label style={{ fontFamily: "'Oswald', sans-serif", fontSize: 13, color: "var(--cb-text-muted)", display: "block", marginBottom: 8 }}>Backup &amp; Restore</label>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            onClick={onExportBackup}
            style={{
              flex: 1,
              padding: "12px 0",
              background: "transparent",
              border: "1px solid var(--cb-border-strong)",
              borderRadius: 3,
              color: "var(--cb-text-secondary)",
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 600,
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: "0.03em",
              cursor: "pointer",
            }}
          >
            Export
          </button>
          <button
            onClick={() => fileInputRef.current && fileInputRef.current.click()}
            style={{
              flex: 1,
              padding: "12px 0",
              background: "transparent",
              border: "1px solid var(--cb-border-strong)",
              borderRadius: 3,
              color: "var(--cb-text-secondary)",
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 600,
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: "0.03em",
              cursor: "pointer",
            }}
          >
            Import
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            style={{ display: "none" }}
            onChange={(e) => {
              const file = e.target.files && e.target.files[0];
              if (file) onImportFile(file);
              e.target.value = "";
            }}
          />
        </div>
        <div style={{ fontSize: 11, color: "var(--cb-text-faint)", marginTop: 6 }}>
          Export a backup file before clearing your browser data or switching devices/browsers — import it here to restore everything.
        </div>
      </div>

      {/* ---- Archive & Start Fresh ---- */}
      <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid var(--cb-border-strong)" }}>
        <label style={{ fontFamily: "'Oswald', sans-serif", fontSize: 13, color: "var(--cb-text-muted)", display: "block", marginBottom: 6 }}>
          Archive &amp; Start Fresh
        </label>
        <div style={{ fontSize: 11, color: "var(--cb-text-faint)", marginBottom: 10 }}>
          Saves your entire session history and training maxes as a named archive, then resets the app for a new program. All-time PBs remain visible across archived programs.
        </div>
        <button
          onClick={onArchive}
          style={{
            width: "100%",
            padding: "12px 0",
            background: "transparent",
            border: "1px solid var(--cb-rust)",
            borderRadius: 3,
            color: "var(--cb-rust)",
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 600,
            fontSize: 12,
            textTransform: "uppercase",
            letterSpacing: "0.03em",
            cursor: "pointer",
          }}
        >
          Archive current program…
        </button>
      </div>

      <button
        onClick={onClose}
        style={{
          marginTop: 16,
          width: "100%",
          padding: "12px 0",
          background: "var(--cb-accent)",
          border: "none",
          borderRadius: 3,
          color: "var(--cb-text-on-accent)",
          fontFamily: "'Oswald', sans-serif",
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.04em",
          fontSize: 13,
          cursor: "pointer",
        }}
      >
        Done
      </button>
      </div>{/* end scroll pane */}
    </div>
  );
}

/* ============================= REST TIMER ============================= */
function RestTimerBar({ timer, notificationsEnabled, onDismiss, onExtend }) {
  const [now, setNow] = useState(() => Date.now());
  const completedEndAtRef = useRef(null);

  useEffect(() => {
    if (!timer) return;
    const syncNow = () => {
      setNow(Date.now());
      if (typeof document === "undefined" || !document.hidden) {
        primeAudioCtx();
      }
    };
    syncNow();
    const intervalId = setInterval(() => setNow(Date.now()), 250);
    const msLeft = timer.endAt - Date.now();
    const timeoutId = msLeft > 0 ? setTimeout(() => setNow(Date.now()), msLeft + 25) : null;
    if (typeof document !== "undefined") document.addEventListener("visibilitychange", syncNow);
    if (typeof window !== "undefined") window.addEventListener("focus", syncNow);
    return () => {
      clearInterval(intervalId);
      if (timeoutId) clearTimeout(timeoutId);
      if (typeof document !== "undefined") document.removeEventListener("visibilitychange", syncNow);
      if (typeof window !== "undefined") window.removeEventListener("focus", syncNow);
    };
  }, [timer]);

  const remainingMs = timer ? timer.endAt - now : 0;
  const remaining = timer ? Math.max(0, Math.ceil(remainingMs / 1000)) : 0;
  const pct = timer ? Math.min(1, Math.max(0, 1 - remaining / timer.duration)) : 0;
  const done = !!timer && remaining <= 0;
  const urgent = !!timer && !done && remaining <= 5;

  useEffect(() => {
    if (!done || !timer) return;
    if (completedEndAtRef.current === timer.endAt) return;
    completedEndAtRef.current = timer.endAt;
    playRestCompleteTone();
    vibrateRestComplete();
    if (notificationsEnabled) notifyRestComplete(timer.label);
  }, [done, timer, notificationsEnabled]);

  if (!timer) return null;

  if (done) {
    return (
      <div
        onClick={onDismiss}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 80,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 18,
          cursor: "pointer",
          animation: "cbRestFlash 0.9s ease-in-out infinite",
          textAlign: "center",
          padding: 24,
        }}
      >
        <span style={{ width: 84, height: 84, borderRadius: "50%", background: "var(--cb-green-light)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="var(--cb-text-on-green)" strokeWidth="3">
            <path d="M4 12.5l5 5L20 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 30, fontWeight: 700, color: "var(--cb-text-primary)", textTransform: "uppercase", letterSpacing: "0.04em" }}>Rest Over</div>
        <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 16, color: "var(--cb-text-secondary)", maxWidth: 320 }}>{timer.label}</div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDismiss();
          }}
          style={{
            marginTop: 10,
            background: "var(--cb-green-light)",
            border: "none",
            borderRadius: 8,
            color: "var(--cb-text-on-green)",
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 700,
            fontSize: 15,
            textTransform: "uppercase",
            letterSpacing: "0.04em",
            padding: "14px 32px",
            cursor: "pointer",
          }}
        >
          Let's Go
        </button>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "var(--cb-text-faint)", marginTop: 4 }}>Tap anywhere to continue</div>
      </div>
    );
  }

  const accent = urgent ? "var(--cb-gold)" : "var(--cb-rust)";
  const accentGlow = urgent ? "rgba(224,164,88,0.33)" : "rgba(200,85,61,0.33)";
  const mm = Math.floor(remaining / 60);
  const ss = String(remaining % 60).padStart(2, "0");
  return (
    <div
      className="cb-timerbar"
      style={{
        position: "fixed",
        left: 10,
        right: 10,
        bottom: "calc(env(safe-area-inset-bottom, 0px) + 18px)",
        zIndex: 50,
        background: "var(--cb-surface)",
        border: `2px solid ${accent}`,
        borderRadius: 14,
        boxShadow: `0 -6px 28px rgba(0,0,0,0.6), 0 2px 22px ${accentGlow}`,
        animation: urgent ? "cbRestUrgentPulse 0.6s ease-in-out infinite" : "cbRestPulse 2.2s ease-in-out infinite",
        overflow: "hidden",
      }}
    >
      <div style={{ height: 4, background: "var(--cb-border)", overflow: "hidden" }}>
        <div style={{ width: `${pct * 100}%`, height: "100%", background: accent, transition: "width 0.25s linear" }} />
      </div>
      <div
        style={{
          padding: "14px 18px",
          display: "flex",
          alignItems: "center",
          gap: 16,
          maxWidth: 640,
          margin: "0 auto",
        }}
      >
        <div style={{ position: "relative", width: 56, height: 56, flexShrink: 0 }}>
          <svg width="56" height="56" viewBox="0 0 56 56">
            <circle cx="28" cy="28" r="24" stroke="var(--cb-border)" strokeWidth="5" fill="none" />
            <circle
              cx="28"
              cy="28"
              r="24"
              stroke={accent}
              strokeWidth="5"
              fill="none"
              strokeDasharray={2 * Math.PI * 24}
              strokeDashoffset={2 * Math.PI * 24 * (1 - pct)}
              strokeLinecap="round"
              transform="rotate(-90 28 28)"
            />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "var(--cb-text-faint)" }}>REST</span>
          </div>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 13, textTransform: "uppercase", color: accent, letterSpacing: "0.05em", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {timer.label}
          </div>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 34, lineHeight: 1.1, color: "var(--cb-text-primary)", fontWeight: 700, letterSpacing: "0.01em" }}>
            {mm}:{ss}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          <button
            onClick={onExtend}
            style={{ background: "transparent", border: "1px solid var(--cb-border-strong)", color: "var(--cb-text-secondary)", borderRadius: 6, padding: "10px 12px", fontSize: 12, cursor: "pointer", fontFamily: "'Oswald', sans-serif", fontWeight: 600 }}
          >
            +30s
          </button>
          <button
            onClick={onDismiss}
            aria-label="Dismiss rest timer"
            style={{ background: "transparent", border: "none", color: "var(--cb-text-muted)", cursor: "pointer", fontSize: 26, lineHeight: 1, padding: "10px 12px", margin: "-10px -12px -10px 0" }}
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================= WORKOUT COMPLETE OVERLAY ============================= */
function WorkoutCompleteOverlay({ label, onBackToOverview, onDismiss }) {
  return (
    <div
      onClick={onDismiss}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 85,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 18,
        cursor: "pointer",
        background: "rgba(15,23,16,0.97)",
        textAlign: "center",
        padding: 24,
      }}
    >
      <span style={{ width: 84, height: 84, borderRadius: "50%", background: "var(--cb-green-light)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="var(--cb-text-on-green)" strokeWidth="3">
          <path d="M4 12.5l5 5L20 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 30, fontWeight: 700, color: "var(--cb-text-primary)", textTransform: "uppercase", letterSpacing: "0.04em" }}>Workout Complete</div>
      {label && <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 16, color: "var(--cb-text-secondary)", maxWidth: 320 }}>{label}</div>}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onBackToOverview();
        }}
        style={{
          marginTop: 10,
          background: "var(--cb-green-light)",
          border: "none",
          borderRadius: 8,
          color: "var(--cb-text-on-green)",
          fontFamily: "'Oswald', sans-serif",
          fontWeight: 700,
          fontSize: 15,
          textTransform: "uppercase",
          letterSpacing: "0.04em",
          padding: "14px 32px",
          cursor: "pointer",
        }}
      >
        Back to Overview
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDismiss();
        }}
        style={{
          background: "transparent",
          border: "none",
          color: "var(--cb-text-muted)",
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 13,
          textDecoration: "underline",
          cursor: "pointer",
          padding: "4px 8px",
        }}
      >
        Stay here
      </button>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "var(--cb-text-faint)", marginTop: 4 }}>Tap anywhere to dismiss</div>
    </div>
  );
}

/* ============================= WEEK OVERVIEW (main page) ============================= */
function WeekOverview({ week, activeProgram = "cbb_v1", programRegistry, allSessions, nextWorkout, maxesLb, unit, roundToLb, roundToKg, barType, onJumpToDay, onPrevWeek, onNextWeek }) {
  const prog = getProgramMeta(activeProgram, programRegistry);
  const isTaperWeek = prog.hasTaper && Number(week) === 16;
  const dayLabels = isTaperWeek
    ? TAPER_LABELS_SORTED.map((l, i) => ({ day: i + 1, label: l.replace(/ from Competition/i, "") }))
    : prog.daysList.map((d) => ({ day: d, label: `Day ${d}` }));
  const phaseName = prog.weekToPhase(week);
  const heading = isTaperWeek ? "Taper Week" : `Week ${week}`;

  const [expandedDays, setExpandedDays] = useState(() => new Set());
  const nextWorkoutKey = nextWorkout ? `${nextWorkout.week}:${nextWorkout.day}` : "none";
  useEffect(() => {
    if (nextWorkout && nextWorkout.week === Number(week)) {
      setExpandedDays(new Set([nextWorkout.day]));
    } else {
      setExpandedDays(new Set());
    }
    // Only reset when the week being viewed changes, or the next-workout day
    // itself actually changes — not on every unrelated session update, which
    // would otherwise wipe out manually expanded/collapsed days.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [week, nextWorkoutKey]);

  const toggleDay = (day) => {
    setExpandedDays((prev) => {
      const next = new Set(prev);
      if (next.has(day)) next.delete(day);
      else next.add(day);
      return next;
    });
  };

  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", width: "100%" }}>
      <div style={{ flexShrink: 0, paddingTop: 16, paddingBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button
            onClick={onPrevWeek}
            disabled={Number(week) <= 1}
            style={{ background: "transparent", border: "1px solid var(--cb-border-strong)", borderRadius: 6, color: Number(week) <= 1 ? "var(--cb-border-strong)" : "var(--cb-text-secondary)", padding: "10px 16px", fontSize: 20, lineHeight: 1, cursor: Number(week) <= 1 ? "default" : "pointer" }}
          >
            ‹
          </button>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 18, fontWeight: 600, color: "var(--cb-accent)", textTransform: "uppercase", letterSpacing: "0.04em" }}>{heading}</div>
            {!isTaperWeek && <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "var(--cb-text-faint)", marginTop: 2 }}>{phaseName}</div>}
          </div>
          <button
            onClick={onNextWeek}
            disabled={Number(week) >= prog.weeksCount}
            style={{ background: "transparent", border: "1px solid var(--cb-border-strong)", borderRadius: 6, color: Number(week) >= prog.weeksCount ? "var(--cb-border-strong)" : "var(--cb-text-secondary)", padding: "10px 16px", fontSize: 20, lineHeight: 1, cursor: Number(week) >= prog.weeksCount ? "default" : "pointer" }}
          >
            ›
          </button>
        </div>
      </div>

      <div className="cb-scroll-pane" style={{ flex: 1, minHeight: 0, paddingTop: 16, paddingBottom: 140 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {dayLabels.map(({ day, label }) => {
          const baseEntries = prog.getEntries(week, day);
          if (baseEntries.length === 0) return null;
          const session = allSessions[`${week}:${day}`] || EMPTY_SESSION();
          const entries = resolveSessionEntries(baseEntries, session);
          const complete = isDayComplete(entries, session);
          const isNext = !!nextWorkout && nextWorkout.week === Number(week) && nextWorkout.day === day;
          const expanded = expandedDays.has(day);
          const borderColor = complete ? "var(--cb-green)" : isNext ? "var(--cb-rust)" : "var(--cb-border)";
          const headerBg = complete ? "rgba(127,174,122,0.16)" : isNext ? "rgba(200,85,61,0.12)" : "var(--cb-surface)";

          return (
            <div
              key={day}
              style={{
                border: `2px solid ${borderColor}`,
                borderRadius: 6,
                overflow: "hidden",
                boxShadow: isNext ? "0 0 0 3px rgba(200,85,61,0.18)" : "none",
              }}
            >
              <div
                onClick={() => toggleDay(day)}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px 16px",
                  background: headerBg,
                  cursor: "pointer",
                  gap: 10,
                  flexWrap: "wrap",
                  rowGap: 8,
                }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", rowGap: 6 }}>
                  {complete ? (
                    <span style={{ width: 22, height: 22, borderRadius: "50%", background: "var(--cb-green)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--cb-text-on-green)" strokeWidth="4">
                        <path d="M4 12.5l5 5L20 6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  ) : isNext ? (
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--cb-rust)", flexShrink: 0 }} />
                  ) : null}
                  <span
                    style={{
                      fontFamily: "'Oswald', sans-serif",
                      fontSize: 15,
                      fontWeight: 700,
                      color: complete ? "var(--cb-green-text)" : isNext ? "var(--cb-rust-light-text)" : "var(--cb-accent)",
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {label}
                  </span>
                  {complete && (
                    <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: 10, fontWeight: 700, color: "var(--cb-text-on-green)", background: "var(--cb-green-light)", borderRadius: 3, padding: "2px 7px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                      Completed
                    </span>
                  )}
                  {isNext && !complete && (
                    <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: 10, fontWeight: 700, color: "var(--cb-text-on-accent)", background: "var(--cb-rust)", borderRadius: 3, padding: "2px 7px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                      Next Workout
                    </span>
                  )}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--cb-text-faint)" strokeWidth="2" style={{ transform: expanded ? "rotate(180deg)" : "none", transition: "transform 0.15s" }}>
                    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onJumpToDay(day);
                    }}
                    style={{
                      background: "transparent",
                      border: "1px solid var(--cb-border-strong)",
                      borderRadius: 6,
                      color: "var(--cb-text-secondary)",
                      fontFamily: "'Oswald', sans-serif",
                      fontSize: 13,
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                      padding: "10px 16px",
                      cursor: "pointer",
                    }}
                  >
                    Open →
                  </button>
                </span>
              </div>
              {expanded &&
                entries.map((entry, idx) => (
                  <div key={idx} style={{ padding: "8px 16px", borderTop: "1px solid var(--cb-border)" }}>
                    <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", rowGap: 4 }}>
                      <LiftBadge lift={resolveLift(entry)} />
                      <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: 14, color: "var(--cb-text-secondary)", wordBreak: "break-word" }}>{entry.exercise}</span>
                      <span style={{ marginLeft: 10, fontSize: 13, color: "var(--cb-text-muted)", fontFamily: "'IBM Plex Mono', monospace", flexShrink: 0 }}>
                        {entry.sets}×{entry.reps ?? "-"}
                      </span>
                      {entry.swappedFrom && (
                        <span style={{ marginLeft: 8, fontSize: 10, fontFamily: "'IBM Plex Mono', monospace", color: "var(--cb-blue)", border: "1px solid var(--cb-blue)", borderRadius: 3, padding: "0px 5px" }}>
                          ⇄ from {entry.swappedFrom}
                        </span>
                      )}
                    </div>
                    <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 6 }}>
                      <LoadDisplay entry={entry} maxesLb={maxesLb} unit={unit} roundToLb={roundToLb} roundToKg={roundToKg} barType={barType} showPlates={false} />
                    </div>
                  </div>
                ))}
            </div>
          );
        })}
      </div>
      </div>
    </div>
  );
}

/* ============================= EXERCISES (program-wide directory) ============================= */
const EXERCISE_GROUP_ORDER = [
  { key: "squat", label: "Squat", color: LIFT_META.squat.color },
  { key: "bench", label: "Bench", color: LIFT_META.bench.color },
  { key: "deadlift", label: "Deadlift", color: LIFT_META.deadlift.color },
  { key: "none", label: "Accessory", color: null },
];

function ExerciseCard({ exercise, lift, stats, unit, loadingData, allTimeBestLb, customDescriptions }) {
  const description = (customDescriptions && customDescriptions[exercise]) || EXERCISE_DESCRIPTIONS[exercise];
  const [expanded, setExpanded] = useState(false);
  const hasData = stats && stats.timesPerformed > 0;

  const displayTotal = hasData ? Math.round(unit === "kg" ? lbToKg(stats.totalTonnageLb) : stats.totalTonnageLb) : 0;
  const displayCurrentPB = hasData ? Math.round((unit === "kg" ? lbToKg(stats.bestWeightLb) : stats.bestWeightLb) * 10) / 10 : 0;
  const displayAllTimePB = allTimeBestLb != null && allTimeBestLb > 0
    ? Math.round((unit === "kg" ? lbToKg(allTimeBestLb) : allTimeBestLb) * 10) / 10
    : displayCurrentPB;
  const displayE1rm = hasData ? Math.round(unit === "kg" ? lbToKg(stats.bestE1rmLb) : stats.bestE1rmLb) : 0;

  const chartData = hasData
    ? stats.history.map((h, i) => ({
        idx: i + 1,
        label: h.week === 16 ? (TAPER_LABELS_SORTED[h.day - 1] || "").replace(/ from Competition/i, "") : `W${h.week}D${h.day}`,
        weight: Math.round((unit === "kg" ? lbToKg(h.w) : h.w) * 10) / 10,
        e1rm: Math.round(unit === "kg" ? lbToKg(epleyE1rmLb(h.w, h.r)) : epleyE1rmLb(h.w, h.r)),
      }))
    : [];

  return (
    <div
      style={{
        padding: "14px 16px",
        border: "1px solid var(--cb-border)",
        borderRadius: 6,
        background: "var(--cb-surface)",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <LiftBadge lift={lift} />
            <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: 15, fontWeight: 600, color: "var(--cb-text-primary)", wordBreak: "break-word" }}>
              {exercise}
            </span>
          </div>
          <div
            style={{
              marginTop: 6,
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 13,
              lineHeight: 1.5,
              color: description ? "var(--cb-text-secondary)" : "var(--cb-text-faint)",
              fontStyle: description ? "normal" : "italic",
            }}
          >
            {description || "No description added yet."}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          {hasData && (
            <button
              className="cb-icon-btn"
              onClick={() => setExpanded((e) => !e)}
              aria-label={expanded ? "Collapse stats" : "Expand stats"}
              style={{
                width: 34,
                height: 34,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "var(--cb-surface-2)",
                border: "1px solid var(--cb-border-strong)",
                borderRadius: "50%",
                color: "var(--cb-text-muted)",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ transform: expanded ? "rotate(180deg)" : "none", transition: "transform 0.15s" }}>
                <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          )}
        </div>
      </div>

      <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid var(--cb-border)" }}>
        {loadingData ? (
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: "var(--cb-text-faint)" }}>Loading history…</div>
        ) : !hasData ? (
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: "var(--cb-text-faint)" }}>Not yet logged</div>
        ) : (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            <div>
              <div style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--cb-text-faint)", fontFamily: "'Oswald', sans-serif" }}>Times</div>
              <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 17, fontWeight: 600, color: "var(--cb-text-primary)" }}>{stats.timesPerformed}</div>
            </div>
            <div>
              <div style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--cb-text-faint)", fontFamily: "'Oswald', sans-serif" }}>Total</div>
              <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 17, fontWeight: 600, color: "var(--cb-text-primary)" }}>
                {displayTotal.toLocaleString()} <span style={{ fontSize: 10, color: "var(--cb-text-muted-2)", fontFamily: "'IBM Plex Mono', monospace" }}>{unitLabel(unit)}</span>
              </div>
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 9, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--cb-text-faint)", fontFamily: "'Oswald', sans-serif" }}>
                <PBMedal size={11} variant="current" />
                Current PB
              </div>
              <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 17, fontWeight: 600, color: "var(--cb-text-primary)" }}>
                {displayCurrentPB} <span style={{ fontSize: 10, color: "var(--cb-text-muted-2)", fontFamily: "'IBM Plex Mono', monospace" }}>{unitLabel(unit)}</span>
              </div>
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 9, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--cb-text-faint)", fontFamily: "'Oswald', sans-serif" }}>
                <PBMedal size={11} variant="alltime" />
                All-Time PB
              </div>
              <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 17, fontWeight: 600, color: "var(--cb-text-primary)" }}>
                {displayAllTimePB} <span style={{ fontSize: 10, color: "var(--cb-text-muted-2)", fontFamily: "'IBM Plex Mono', monospace" }}>{unitLabel(unit)}</span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--cb-text-faint)", fontFamily: "'Oswald', sans-serif" }}>E1RM</div>
              <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 17, fontWeight: 600, color: "var(--cb-text-primary)" }}>
                {displayE1rm} <span style={{ fontSize: 10, color: "var(--cb-text-muted-2)", fontFamily: "'IBM Plex Mono', monospace" }}>{unitLabel(unit)}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {expanded && hasData && (
        <div style={{ marginTop: 14 }}>
          <div style={{ width: "100%", height: 160 }}>
            <ResponsiveContainer>
              <LineChart data={chartData} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
                <CartesianGrid stroke="var(--cb-border)" strokeDasharray="3 3" />
                <XAxis dataKey="label" stroke="var(--cb-text-faint)" fontSize={9} tickLine={false} />
                <YAxis stroke="var(--cb-text-faint)" fontSize={9} tickLine={false} domain={["auto", "auto"]} />
                <Tooltip contentStyle={{ background: "var(--cb-surface-2)", border: "1px solid var(--cb-border-strong)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 11 }} />
                <Legend wrapperStyle={{ fontFamily: "'Oswald', sans-serif", fontSize: 11 }} />
                <Line type="monotone" dataKey="weight" stroke="var(--cb-text-primary)" dot={{ r: 2 }} name={`Weight (${unitLabel(unit)})`} strokeWidth={2} />
                <Line type="monotone" dataKey="e1rm" stroke="var(--cb-rust)" dot={{ r: 2 }} name={`E1RM (${unitLabel(unit)})`} strokeWidth={1.5} strokeDasharray="4 3" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="cb-scroll-pane" style={{ marginTop: 10, maxHeight: 280, overflowY: "auto", WebkitOverflowScrolling: "touch" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {stats.history
              .slice()
              .reverse()
              .map((h, i) => {
                const label = h.week === 16 ? (TAPER_LABELS_SORTED[h.day - 1] || "").replace(/ from Competition/i, "") : `Week ${h.week} · Day ${h.day}`;
                const wDisplay = Math.round((unit === "kg" ? lbToKg(h.w) : h.w) * 100) / 100;
                const isAT = h.w >= (allTimeBestLb ?? stats.bestWeightLb);
                const isCur = !isAT && h.w >= stats.bestWeightLb;
                const histBadge = isAT ? "alltime" : isCur ? "current" : null;
                return (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderTop: i === 0 ? "none" : "1px solid var(--cb-border-2)" }}>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 12, color: "var(--cb-text-secondary)" }}>{label}</div>
                      {h.swappedFrom && (
                        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, color: "var(--cb-blue)", marginTop: 1 }}>
                          ⇄ Swapped from {h.swappedFrom}{h.swapNote ? ` (${h.swapNote})` : ""}
                        </div>
                      )}
                      {h.archiveLabel && (
                        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, color: "var(--cb-text-faint)", marginTop: 1, fontStyle: "italic" }}>{h.archiveLabel}</div>
                      )}
                      {h.date && <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "var(--cb-text-faint)", marginTop: 1 }}>{h.date}</div>}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
                      {histBadge && <PBMedal size={14} variant={histBadge} />}
                      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: "var(--cb-text-primary)" }}>
                        {wDisplay} {unitLabel(unit)} × {h.r} reps
                        {h.rpe != null ? ` @${h.rpe}` : ""}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ExercisesView({ initialSearch, onConsumeInitialSearch, allSessions, archives, activeProgram = "cbb_v1", programRegistry, customDescriptions, startDate, unit, loadingData }) {
  const [search, setSearch] = useState(() => initialSearch || "");
  const [collapsedGroups, setCollapsedGroups] = useState(() => new Set(EXERCISE_GROUP_ORDER.map((g) => g.key)));

  useEffect(() => {
    if (initialSearch && onConsumeInitialSearch) onConsumeInitialSearch();
    // Only meant to run once, right after this view mounts with a linked-in
    // search term — not on every keystroke change to the local search state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleGroup = (key) => {
    setCollapsedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  /* One pass over every logged session builds, per exercise: how many times
     it's been logged with actual weight & reps, total tonnage, best single
     weight, best E1RM, and the full chronological history for the chart.
     Restricted to sessions on/after the entered program start date, when set. */
  /* All-time best: scans live sessions + all archived programs */
  const allTimeBestWeightLb = useMemo(() => computeAllTimeBestWeights(allSessions, archives, activeProgram, programRegistry), [allSessions, archives, activeProgram, programRegistry]);
  /* Current-program best: live sessions only */
  const currentProgramBestWeightLb = useMemo(() => computeCurrentProgramBestWeights(allSessions, activeProgram, programRegistry), [allSessions, activeProgram, programRegistry]);
  const knownExercises = useMemo(() => collectKnownExercises(allSessions, archives, activeProgram, programRegistry), [allSessions, archives, activeProgram, programRegistry]);

  const statsByExercise = useMemo(() => {
    const map = {};
    knownExercises.forEach(({ exercise }) => {
      map[exercise] = {
        timesPerformed: 0,
        totalTonnageLb: 0,
        bestWeightLb: currentProgramBestWeightLb[exercise] || 0,
        bestE1rmLb: 0,
        history: [],
      };
    });

    /* Helper: scan one sessions map into the stats map.
       archiveLabel is shown in history entries so you can tell which
       program a set came from (null = current live program). */
    const scanSessions = (sessionsMap, archiveLabel, getBaseEntries) => {
      for (const key of Object.keys(sessionsMap || {})) {
        const [weekStr, dayStr] = key.split(":");
        const week = Number(weekStr);
        const day = Number(dayStr);
        const session = sessionsMap[key];
        const entries = resolveSessionEntries(getBaseEntries(week, day), session);
        entries.forEach((entry, idx) => {
          const stat = map[entry.exercise];
          if (!stat) return;
          const log = session.logs?.[idx];
          if (!log || log.w == null || log.r == null) return;
          stat.timesPerformed += 1;
          const sets = Number(entry.sets) || 0;
          stat.totalTonnageLb += sets * log.r * log.w;
          const e1rm = epleyE1rmLb(log.w, log.r);
          if (e1rm && e1rm > stat.bestE1rmLb) stat.bestE1rmLb = e1rm;
          stat.history.push({
            week,
            day,
            date: session.date,
            w: log.w,
            r: log.r,
            rpe: log.rpe,
            archiveLabel,
            swappedFrom: entry.swappedFrom || null,
            swapNote: entry.swapNote || "",
          });
        });
      }
    };

    /* Scan archived programs first (oldest → newest), then the live program */
    (archives || []).forEach((archive) => scanSessions(archive.sessions || {}, archive.name, (w, d) => resolveArchiveEntries(archive, w, d, programRegistry)));
    scanSessions(allSessions, null, (w, d) => getEntriesForProgram(activeProgram, w, d, programRegistry));

    Object.values(map).forEach((s) => s.history.sort((a, b) => {
      /* Sort by calendar date when available, otherwise by week/day */
      if (a.date && b.date) return a.date < b.date ? -1 : a.date > b.date ? 1 : 0;
      return a.week - b.week || a.day - b.day;
    }));
    return map;
  }, [allSessions, archives, activeProgram, programRegistry, knownExercises, startDate, currentProgramBestWeightLb]);

  const visibleExercises = useMemo(() => {
    const q = search.trim().toLowerCase();
    return knownExercises.filter(({ exercise, programs }) => {
      const inActive = programs.has(activeProgram);
      const hasHistory = (statsByExercise[exercise]?.timesPerformed || 0) > 0;
      if (!inActive && !hasHistory) return false;
      if (q && !exercise.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [search, activeProgram, statsByExercise, knownExercises]);

  const groups = useMemo(() => {
    const byKey = { squat: [], bench: [], deadlift: [], none: [] };
    visibleExercises.forEach((ex) => {
      byKey[ex.lift || "none"].push(ex);
    });
    return EXERCISE_GROUP_ORDER.map((g) => ({ ...g, items: byKey[g.key] })).filter((g) => g.items.length > 0);
  }, [visibleExercises]);

  const isSearchActive = search.trim() !== "";

  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", width: "100%" }}>
      <div style={{ flexShrink: 0, paddingTop: 16, paddingBottom: 14 }}>
      <div style={{ position: "relative" }}>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search exercises…"
          style={{
            width: "100%",
            padding: search ? "10px 40px 10px 12px" : "10px 12px",
            background: "var(--cb-surface)",
            border: "1px solid var(--cb-border-strong)",
            borderRadius: 6,
            color: "var(--cb-text-primary)",
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 14,
          }}
        />
        {search && (
          <button
            className="cb-clear-btn"
            onClick={() => setSearch("")}
            aria-label="Clear search"
            style={{
              position: "absolute",
              top: "50%",
              right: 4,
              transform: "translateY(-50%)",
              width: 36,
              height: 36,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "transparent",
              border: "none",
              color: "var(--cb-text-muted)",
              fontSize: 20,
              lineHeight: 1,
              cursor: "pointer",
            }}
          >
            ×
          </button>
        )}
      </div>
      </div>

      <div className="cb-scroll-pane" style={{ flex: 1, minHeight: 0, paddingTop: 20, paddingBottom: 140 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {groups.length === 0 ? (
          <div style={{ color: "var(--cb-text-faint)", fontSize: 13, padding: 24, border: "1px dashed var(--cb-border-strong)", borderRadius: 6, textAlign: "center" }}>
            No exercises match your search.
          </div>
        ) : (
          groups.map((group) => {
            const isOpen = isSearchActive || !collapsedGroups.has(group.key);
            return (
              <div key={group.key}>
                <div
                  onClick={() => toggleGroup(group.key)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                    marginBottom: isOpen ? 10 : 0,
                    paddingBottom: 8,
                    borderBottom: "1px solid var(--cb-border)",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    {group.color ? (
                      <span style={{ width: 9, height: 9, borderRadius: "50%", background: group.color, flexShrink: 0 }} />
                    ) : (
                      <span style={{ width: 9, height: 9, borderRadius: "50%", border: "1.5px solid var(--cb-border-muted)", flexShrink: 0 }} />
                    )}
                    <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: 13, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--cb-text-muted)", fontWeight: 600 }}>
                      {group.label}
                    </span>
                    <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: "var(--cb-text-faint)" }}>{group.items.length}</span>
                  </div>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--cb-text-faint)"
                    strokeWidth="2"
                    style={{ transform: isOpen ? "rotate(180deg)" : "none", transition: "transform 0.15s", flexShrink: 0 }}
                  >
                    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                {isOpen && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {group.items.map(({ exercise, lift }) => (
                      <ExerciseCard key={exercise} exercise={exercise} lift={lift} stats={statsByExercise[exercise]} unit={unit} loadingData={loadingData} allTimeBestLb={allTimeBestWeightLb[exercise]} customDescriptions={customDescriptions} />
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
      </div>
    </div>
  );
}

/* ============================= PR SECTION (used inside InsightsView) ============================= */
function PRSection({ prData, unit, archives }) {
  const hasArchives = (archives || []).length > 0;
  const [scope, setScope] = useState("alltime"); // "alltime" | "current"

  const activeSeries = scope === "alltime" ? prData.allTimeSeries : prData.series;
  const activeBest   = scope === "alltime" ? prData.allTimeBest   : prData.best;

  /* For the current-program view keep the original week-indexed x-axis label.
     For all-time use the date string (trimmed to MM-DD or YY-MM-DD). */
  const xKey = scope === "alltime" ? "date" : "week";
  const xFormatter = scope === "alltime"
    ? (d) => (d && d.length >= 10 ? d.slice(5) : d)   // "YYYY-MM-DD" → "MM-DD"
    : (w) => `W${w}`;
  const tooltipLabel = scope === "alltime"
    ? (d) => d
    : (w) => `Week ${w}`;

  return (
    <div>
      {/* Scope filter — only shown when there is archived data to compare */}
      {hasArchives && (
        <div style={{ display: "flex", gap: 0, marginBottom: 14, border: "1px solid var(--cb-border-strong)", borderRadius: 4, overflow: "hidden", alignSelf: "flex-start", width: "fit-content" }}>
          {[{ key: "alltime", label: "All Time" }, { key: "current", label: "Current Program" }].map((opt) => (
            <button
              key={opt.key}
              onClick={() => setScope(opt.key)}
              style={{
                padding: "8px 14px",
                fontSize: 12,
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 600,
                background: scope === opt.key ? "var(--cb-accent)" : "transparent",
                color: scope === opt.key ? "var(--cb-text-on-accent)" : "var(--cb-text-muted-2)",
                border: "none",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      {/* One card per lift */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {["squat", "bench", "deadlift"].map((lift) => {
          const b = activeBest[lift];
          const liftHasData = b.e1rm > 0 || b.weight > 0;

          /* How many data points exist for this lift in the series? */
          const pointsWithData = activeSeries.filter((pt) => pt[`${lift}_weight`] || pt[`${lift}_e1rm`]);
          /* Scrollable chart: cap visible window at ~20 points; if more, show a scroll container */
          const POINTS_PER_VIEW = 20;
          const needsScroll = pointsWithData.length > POINTS_PER_VIEW;
          /* Width in px per data point so the chart doesn't crowd on mobile */
          const chartPxPerPoint = 28;
          const chartMinWidth = Math.max(300, pointsWithData.length * chartPxPerPoint);

          return (
            <div key={lift} style={{ border: "1px solid var(--cb-border)", borderRadius: 6, padding: 14, background: "var(--cb-surface)" }}>
              {/* Header */}
              <div style={{ display: "flex", alignItems: "center", marginBottom: 10 }}>
                <LiftBadge lift={lift} />
                <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: 14, textTransform: "uppercase", letterSpacing: "0.04em", color: "var(--cb-text-primary)", fontWeight: 600 }}>
                  {LIFT_META[lift].label}
                </span>
              </div>

              {!liftHasData ? (
                <div style={{ color: "var(--cb-text-faint)", fontSize: 12, padding: "16px 0", textAlign: "center" }}>No sets logged yet</div>
              ) : (
                <>
                  {/* Stat boxes */}
                  <div style={{ display: "flex", gap: 18, marginBottom: 12, flexWrap: "wrap" }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--cb-text-faint)", fontFamily: "'Oswald', sans-serif" }}>
                        <PBMedal size={10} variant={scope === "alltime" ? "alltime" : "current"} />
                        {scope === "alltime" ? "All-Time E1RM" : "Program E1RM"}
                      </div>
                      <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 22, fontWeight: 600, color: "var(--cb-text-primary)" }}>
                        {b.e1rm || "—"} <span style={{ fontSize: 11, color: "var(--cb-text-muted-2)", fontFamily: "'IBM Plex Mono', monospace" }}>{unitLabel(unit)}</span>
                      </div>
                    </div>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--cb-text-faint)", fontFamily: "'Oswald', sans-serif" }}>
                        <PBMedal size={10} variant={scope === "alltime" ? "alltime" : "current"} />
                        {scope === "alltime" ? "All-Time Heaviest" : "Program Heaviest"}
                      </div>
                      <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 22, fontWeight: 600, color: "var(--cb-text-primary)" }}>
                        {b.weight || "—"} <span style={{ fontSize: 11, color: "var(--cb-text-muted-2)", fontFamily: "'IBM Plex Mono', monospace" }}>{unitLabel(unit)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Chart — horizontally scrollable when there are many data points */}
                  {pointsWithData.length > 0 && (
                    <>
                      {needsScroll && (
                        <div style={{ fontSize: 10, color: "var(--cb-text-faint)", fontFamily: "'IBM Plex Mono', monospace", marginBottom: 4 }}>
                          ← scroll chart →
                        </div>
                      )}
                      <div
                        className="cb-scroll-pane"
                        style={{ overflowX: needsScroll ? "auto" : "visible", overflowY: "hidden", WebkitOverflowScrolling: "touch" }}
                      >
                        <div style={{ width: needsScroll ? chartMinWidth : "100%", height: 140 }}>
                          <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={activeSeries} margin={{ top: 4, right: 8, bottom: 0, left: -28 }}>
                              <CartesianGrid stroke="var(--cb-border)" strokeDasharray="3 3" />
                              <XAxis
                                dataKey={xKey}
                                stroke="var(--cb-text-faint)"
                                fontSize={9}
                                tickLine={false}
                                tickFormatter={xFormatter}
                                interval={needsScroll ? 0 : "preserveStartEnd"}
                              />
                              <YAxis stroke="var(--cb-text-faint)" fontSize={9} tickLine={false} domain={["auto", "auto"]} />
                              <Tooltip
                                contentStyle={{ background: "var(--cb-surface-2)", border: "1px solid var(--cb-border-strong)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 11 }}
                                labelFormatter={tooltipLabel}
                              />
                              <Line type="monotone" dataKey={`${lift}_e1rm`} stroke="var(--cb-text-primary)" strokeDasharray="4 3" dot={{ r: 2 }} connectNulls name="E1RM" strokeWidth={1.5} />
                              <Line type="monotone" dataKey={`${lift}_weight`} stroke={LIFT_META[lift].color} dot={{ r: 2 }} connectNulls name="Heaviest" strokeWidth={2} />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 14, marginTop: 4, justifyContent: "center", fontSize: 10, color: "var(--cb-text-muted-2)", fontFamily: "'IBM Plex Mono', monospace" }}>
                        <span>— E1RM</span>
                        <span style={{ opacity: 0.7 }}>┄ Heaviest</span>
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================= INSIGHTS (E1RM CHART + HEATMAP) ============================= */
function InsightsView({ unit, sessions, archives, activeProgram = "cbb_v1", programRegistry, loadingData }) {
  const prog = getProgramMeta(activeProgram, programRegistry);
  const weeksList = useMemo(() => Array.from({ length: prog.weeksCount }, (_, i) => i + 1), [prog.weeksCount]);

  const chartData = useMemo(() => {
    const perWeek = {}; // week -> {squat, bench, deadlift}
    for (const w of weeksList) perWeek[w] = { week: w };
    for (const key of Object.keys(sessions)) {
      const [weekStr, dayStr] = key.split(":");
      const week = Number(weekStr);
      const day = Number(dayStr);
      if (!perWeek[week]) continue;
      const session = sessions[key];
      const entries = resolveSessionEntries(prog.getEntries(week, day), session);
      entries.forEach((entry, idx) => {
        const log = session.logs?.[idx];
        const lift = resolveLift(entry);
        if (!log || log.w == null || log.r == null || !lift) return;
        const e1rm = epleyE1rmLb(log.w, log.r);
        if (!e1rm) return;
        const display = unit === "kg" ? lbToKg(e1rm) : e1rm;
        const cur = perWeek[week][lift];
        if (!cur || display > cur) perWeek[week][lift] = Math.round(display);
      });
    }
    return Object.values(perWeek);
  }, [sessions, unit, prog, weeksList]);

  const tonnageData = useMemo(() => {
    const perWeek = {}; // week -> {squat, bench, deadlift} tonnage totals
    for (const w of weeksList) perWeek[w] = { week: w, squat: 0, bench: 0, deadlift: 0 };
    for (const key of Object.keys(sessions)) {
      const [weekStr, dayStr] = key.split(":");
      const week = Number(weekStr);
      const day = Number(dayStr);
      if (!perWeek[week]) continue;
      const session = sessions[key];
      const entries = resolveSessionEntries(prog.getEntries(week, day), session);
      entries.forEach((entry, idx) => {
        const log = session.logs?.[idx];
        const lift = resolveLift(entry);
        if (!log || log.w == null || log.r == null || !lift) return;
        const sets = Number(entry.sets);
        if (!sets) return;
        const tonnageLb = sets * log.r * log.w;
        const display = unit === "kg" ? lbToKg(tonnageLb) : tonnageLb;
        perWeek[week][lift] += display;
      });
    }
    return Object.values(perWeek).map((w) => ({
      week: w.week,
      squat: Math.round(w.squat) || null,
      bench: Math.round(w.bench) || null,
      deadlift: Math.round(w.deadlift) || null,
    }));
  }, [sessions, unit, prog, weeksList]);

  const prData = useMemo(() => {
    /* Build a flat chronological history of best weight + e1rm per session,
       per lift — scanning archives first (oldest → newest), then live sessions.
       Each point gets a short label for the x-axis. */
    const perWeek = {};
    for (const w of weeksList) perWeek[w] = { week: w };
    const best = {
      squat:    { e1rm: 0, weight: 0 },
      bench:    { e1rm: 0, weight: 0 },
      deadlift: { e1rm: 0, weight: 0 },
    };
    for (const key of Object.keys(sessions)) {
      const [weekStr, dayStr] = key.split(":");
      const week = Number(weekStr);
      const day  = Number(dayStr);
      if (!perWeek[week]) continue;
      const session = sessions[key];
      const entries = resolveSessionEntries(prog.getEntries(week, day), session);
      entries.forEach((entry, idx) => {
        const log  = session.logs?.[idx];
        const lift = resolveLift(entry);
        if (!log || !lift || !LIFT_META[lift]) return;
        if (log.w != null) {
          const wDisplay = unit === "kg" ? lbToKg(log.w) : log.w;
          const curW = perWeek[week][`${lift}_weight`];
          if (!curW || wDisplay > curW) perWeek[week][`${lift}_weight`] = Math.round(wDisplay * 10) / 10;
          if (wDisplay > best[lift].weight) best[lift].weight = Math.round(wDisplay * 10) / 10;
        }
        if (log.w != null && log.r != null) {
          const e1rm = epleyE1rmLb(log.w, log.r);
          if (e1rm) {
            const eDisplay = unit === "kg" ? lbToKg(e1rm) : e1rm;
            const curE = perWeek[week][`${lift}_e1rm`];
            if (!curE || eDisplay > curE) perWeek[week][`${lift}_e1rm`] = Math.round(eDisplay);
            if (eDisplay > best[lift].e1rm) best[lift].e1rm = Math.round(eDisplay);
          }
        }
      });
    }

    /* All-time history: one chronological data point per unique date×lift,
       collapsing all sets on the same calendar date to the best of that day. */
    const buildHistory = (sessionsMap, labelPrefix, getBaseEntries) => {
      const byDate = {}; // date -> { squat_e1rm, squat_weight, ... }
      for (const key of Object.keys(sessionsMap || {})) {
        const [weekStr, dayStr] = key.split(":");
        const week = Number(weekStr);
        const day  = Number(dayStr);
        const session = sessionsMap[key];
        const dateKey = session.date || `${labelPrefix}W${week}D${day}`;
        if (!byDate[dateKey]) byDate[dateKey] = { date: dateKey };
        const entries = resolveSessionEntries(getBaseEntries(week, day), session);
        entries.forEach((entry, idx) => {
          const log  = session.logs?.[idx];
          const lift = resolveLift(entry);
          if (!log || !lift || !LIFT_META[lift]) return;
          if (log.w != null) {
            const wD = unit === "kg" ? lbToKg(log.w) : log.w;
            const cur = byDate[dateKey][`${lift}_weight`];
            if (!cur || wD > cur) byDate[dateKey][`${lift}_weight`] = Math.round(wD * 10) / 10;
          }
          if (log.w != null && log.r != null) {
            const e1rm = epleyE1rmLb(log.w, log.r);
            if (e1rm) {
              const eD = unit === "kg" ? lbToKg(e1rm) : e1rm;
              const cur = byDate[dateKey][`${lift}_e1rm`];
              if (!cur || eD > cur) byDate[dateKey][`${lift}_e1rm`] = Math.round(eD);
            }
          }
        });
      }
      return byDate;
    };

    /* Merge archive history + live history into one sorted array */
    const allByDate = {};
    (archives || []).forEach((archive) => {
      const archiveDates = buildHistory(archive.sessions || {}, archive.name.slice(0, 8), (w, d) => resolveArchiveEntries(archive, w, d, programRegistry));
      Object.assign(allByDate, archiveDates);
    });
    const liveDates = buildHistory(sessions, "", (w, d) => getEntriesForProgram(activeProgram, w, d, programRegistry));
    Object.assign(allByDate, liveDates);
    const allTimeSeries = Object.values(allByDate).sort((a, b) => (a.date < b.date ? -1 : 1));

    /* Also compute archive+live "best" for the all-time stat boxes */
    const allTimeBest = {
      squat:    { e1rm: 0, weight: 0 },
      bench:    { e1rm: 0, weight: 0 },
      deadlift: { e1rm: 0, weight: 0 },
    };
    allTimeSeries.forEach((pt) => {
      ["squat", "bench", "deadlift"].forEach((lift) => {
        if ((pt[`${lift}_weight`] || 0) > allTimeBest[lift].weight) allTimeBest[lift].weight = pt[`${lift}_weight`];
        if ((pt[`${lift}_e1rm`]   || 0) > allTimeBest[lift].e1rm)   allTimeBest[lift].e1rm   = pt[`${lift}_e1rm`];
      });
    });

    return { series: Object.values(perWeek), best, allTimeSeries, allTimeBest };
  }, [sessions, archives, unit, prog, weeksList, activeProgram, programRegistry]);

  const heatmapCells = useMemo(() => {
    const cells = [];
    for (const week of weeksList) {
      for (const day of prog.daysList) {
        const session = sessions[`${week}:${day}`];
        const entries = resolveSessionEntries(prog.getEntries(week, day), session);
        let total = 0;
        let done = 0;
        entries.forEach((entry, idx) => {
          const setTotal = totalSetsFor(entry);
          total += setTotal;
          if (session) done += getSetStates(entry, session, idx).filter(Boolean).length;
        });
        cells.push({ week, day, total, done, pct: total ? done / total : null });
      }
    }
    return cells;
  }, [sessions, prog, weeksList]);

  const hasAnyE1rm = chartData.some((d) => d.squat || d.bench || d.deadlift);
  const hasAnyPR = Object.values(prData.allTimeBest).some((b) => b.e1rm > 0 || b.weight > 0);
  const hasAnyTonnage = tonnageData.some((d) => d.squat || d.bench || d.deadlift);

  return (
    <div style={{ marginTop: 8 }}>
      <CollapsibleSection title={`Estimated 1RM by week (${unitLabel(unit)})`} defaultOpen={false}>
        {loadingData ? (
          <div style={{ color: "var(--cb-text-faint)", fontSize: 13, padding: 20 }}>Loading logged sets…</div>
        ) : !hasAnyE1rm ? (
          <div style={{ color: "var(--cb-text-faint)", fontSize: 13, padding: 20, border: "1px dashed var(--cb-border-strong)", borderRadius: 6, textAlign: "center" }}>
            Log actual weight &amp; reps on a set (tap the arrow on any exercise) to start building this chart.
          </div>
        ) : (
          <div style={{ width: "100%", height: 260 }}>
            <ResponsiveContainer>
              <LineChart data={chartData} margin={{ top: 8, right: 12, bottom: 0, left: -18 }}>
                <CartesianGrid stroke="var(--cb-border)" strokeDasharray="3 3" />
                <XAxis dataKey="week" stroke="var(--cb-text-faint)" fontSize={11} tickLine={false} label={{ value: "Week", position: "insideBottom", offset: -2, fill: "var(--cb-text-faint)", fontSize: 11 }} />
                <YAxis stroke="var(--cb-text-faint)" fontSize={11} tickLine={false} domain={["auto", "auto"]} />
                <Tooltip contentStyle={{ background: "var(--cb-surface-2)", border: "1px solid var(--cb-border-strong)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 12 }} labelFormatter={(w) => `Week ${w}`} />
                <Legend wrapperStyle={{ fontFamily: "'Oswald', sans-serif", fontSize: 12 }} />
                <Line type="monotone" dataKey="squat" stroke={LIFT_META.squat.color} dot={{ r: 3 }} connectNulls name="Squat" />
                <Line type="monotone" dataKey="bench" stroke={LIFT_META.bench.color} dot={{ r: 3 }} connectNulls name="Bench" />
                <Line type="monotone" dataKey="deadlift" stroke={LIFT_META.deadlift.color} dot={{ r: 3 }} connectNulls name="Deadlift" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </CollapsibleSection>

      <CollapsibleSection title={`Weekly Volume (${unitLabel(unit)})`} defaultOpen={false}>
        {loadingData ? (
          <div style={{ color: "var(--cb-text-faint)", fontSize: 13, padding: 20 }}>Loading logged sets…</div>
        ) : !hasAnyTonnage ? (
          <div style={{ color: "var(--cb-text-faint)", fontSize: 13, padding: 20, border: "1px dashed var(--cb-border-strong)", borderRadius: 6, textAlign: "center" }}>
            Log actual weight &amp; reps to see tonnage (sets × reps × weight) per lift by week.
          </div>
        ) : (
          <div style={{ width: "100%", height: 240 }}>
            <ResponsiveContainer>
              <BarChart data={tonnageData} margin={{ top: 8, right: 12, bottom: 0, left: -10 }}>
                <CartesianGrid stroke="var(--cb-border)" strokeDasharray="3 3" />
                <XAxis dataKey="week" stroke="var(--cb-text-faint)" fontSize={11} tickLine={false} label={{ value: "Week", position: "insideBottom", offset: -2, fill: "var(--cb-text-faint)", fontSize: 11 }} />
                <YAxis stroke="var(--cb-text-faint)" fontSize={11} tickLine={false} />
                <Tooltip contentStyle={{ background: "var(--cb-surface-2)", border: "1px solid var(--cb-border-strong)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 12 }} labelFormatter={(w) => `Week ${w}`} />
                <Legend wrapperStyle={{ fontFamily: "'Oswald', sans-serif", fontSize: 12 }} />
                <Bar dataKey="squat" fill={LIFT_META.squat.color} name="Squat" radius={[2, 2, 0, 0]} />
                <Bar dataKey="bench" fill={LIFT_META.bench.color} name="Bench" radius={[2, 2, 0, 0]} />
                <Bar dataKey="deadlift" fill={LIFT_META.deadlift.color} name="Deadlift" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </CollapsibleSection>

      <CollapsibleSection title="Personal Records" defaultOpen={false}>
        {loadingData ? (
          <div style={{ color: "var(--cb-text-faint)", fontSize: 13, padding: 20 }}>Loading logged sets…</div>
        ) : !hasAnyPR ? (
          <div style={{ color: "var(--cb-text-faint)", fontSize: 13, padding: 20, border: "1px dashed var(--cb-border-strong)", borderRadius: 6, textAlign: "center" }}>
            Log actual weight &amp; reps to track your heaviest lifts and best estimated 1RM per lift here.
          </div>
        ) : (
          <PRSection prData={prData} unit={unit} archives={archives} />
        )}
      </CollapsibleSection>

      <CollapsibleSection title="Adherence" defaultOpen={false}>
        {loadingData ? (
          <div style={{ color: "var(--cb-text-faint)", fontSize: 13 }}>Loading…</div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: `40px repeat(${prog.daysList.length}, 1fr)`, gap: 4, maxWidth: prog.daysList.length > 4 ? 460 : 420 }}>
            <div />
            {prog.daysList.map((d) => (
              <div key={d} style={{ textAlign: "center", fontSize: 10, color: "var(--cb-text-faint)", fontFamily: "'IBM Plex Mono', monospace" }}>
                D{d}
              </div>
            ))}
            {weeksList.map((week) => (
              <React.Fragment key={week}>
                <div style={{ fontSize: 10, color: "var(--cb-text-faint)", fontFamily: "'IBM Plex Mono', monospace", display: "flex", alignItems: "center" }}>
                  {prog.hasTaper && week === 16 ? "Tp" : `W${week}`}
                </div>
                {prog.daysList.map((day) => {
                  const cell = heatmapCells.find((c) => c.week === week && c.day === day);
                  const empty = !cell || cell.total === 0;
                  const alpha = empty ? 0 : 0.18 + cell.pct * 0.72;
                  return (
                    <div
                      key={day}
                      title={empty ? "No session" : `Week ${week} Day ${day}: ${cell.done}/${cell.total} sets done`}
                      style={{
                        aspectRatio: "1",
                        borderRadius: 3,
                        background: empty ? "var(--cb-surface)" : `rgba(200,85,61,${alpha})`,
                        border: "1px solid var(--cb-border)",
                      }}
                    />
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        )}
      </CollapsibleSection>
    </div>
  );
}

/* ============================= EXERCISE HISTORY DRILL-DOWN ============================= */
function ExerciseHistoryModal({ exercise, sessions, activeProgram = "cbb_v1", programRegistry, unit, onClose }) {
  const rows = useMemo(() => {
    const out = [];
    for (const key of Object.keys(sessions)) {
      const [weekStr, dayStr] = key.split(":");
      const week = Number(weekStr);
      const day = Number(dayStr);
      const session = sessions[key];
      const entries = resolveSessionEntries(getEntriesForProgram(activeProgram, week, day, programRegistry), session);
      entries.forEach((entry, idx) => {
        if (entry.exercise !== exercise) return;
        const log = session.logs?.[idx];
        const setStates = getSetStates(entry, session, idx);
        const anySetDone = setStates.some(Boolean);
        if (!anySetDone && (!log || (log.w == null && log.r == null && log.rpe == null))) return;
        out.push({ week, day, date: session.date, entry, log: log || {}, done: anySetDone });
      });
    }
    out.sort((a, b) => a.week - b.week || a.day - b.day);
    return out;
  }, [exercise, sessions, activeProgram, programRegistry]);

  const lift = rows.length ? resolveLift(rows[0].entry) : null;
  let bestWeight = 0;
  let bestE1rm = 0;
  rows.forEach((r) => {
    if (r.log.w != null) {
      const wd = unit === "kg" ? lbToKg(r.log.w) : r.log.w;
      if (wd > bestWeight) bestWeight = wd;
      if (r.log.r != null) {
        const e = epleyE1rmLb(r.log.w, r.log.r);
        if (e) {
          const ed = unit === "kg" ? lbToKg(e) : e;
          if (ed > bestE1rm) bestE1rm = ed;
        }
      }
    }
  });

  return (
    <div
      onClick={onClose}
      style={{ position: "fixed", inset: 0, background: "rgba(10,9,8,0.72)", zIndex: 60, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--cb-surface)",
          border: "1px solid var(--cb-border-strong)",
          borderRadius: 8,
          width: "100%",
          maxWidth: 460,
          maxHeight: "80vh",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
        }}
      >
        <div style={{ flexShrink: 0, padding: "16px 18px 12px", borderBottom: "1px solid var(--cb-border)", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
          <div style={{ minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <LiftBadge lift={lift} />
              <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: 17, fontWeight: 600, color: "var(--cb-text-primary)", wordBreak: "break-word" }}>{exercise}</span>
            </div>
            {rows.length > 0 && (
              <div style={{ display: "flex", gap: 16, marginTop: 8 }}>
                <div>
                  <div style={{ fontSize: 9, textTransform: "uppercase", color: "var(--cb-text-faint)", fontFamily: "'Oswald', sans-serif" }}>Heaviest</div>
                  <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, color: "var(--cb-accent)" }}>
                    {bestWeight ? `${Math.round(bestWeight * 10) / 10} ${unitLabel(unit)}` : "—"}
                  </div>
                </div>
                {bestE1rm > 0 && (
                  <div>
                    <div style={{ fontSize: 9, textTransform: "uppercase", color: "var(--cb-text-faint)", fontFamily: "'Oswald', sans-serif" }}>Best E1RM</div>
                    <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, color: "var(--cb-accent)" }}>{Math.round(bestE1rm)} {unitLabel(unit)}</div>
                  </div>
                )}
                <div>
                  <div style={{ fontSize: 9, textTransform: "uppercase", color: "var(--cb-text-faint)", fontFamily: "'Oswald', sans-serif" }}>Times logged</div>
                  <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, color: "var(--cb-accent)" }}>{rows.length}</div>
                </div>
              </div>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            style={{
              width: 34,
              height: 34,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "transparent",
              border: "none",
              color: "var(--cb-text-faint)",
              fontSize: 22,
              lineHeight: 1,
              cursor: "pointer",
              flexShrink: 0,
              margin: "-6px -6px 0 0",
            }}
          >
            ×
          </button>
        </div>
        <div className="cb-scroll-pane" style={{ flex: 1, minHeight: 0, padding: "6px 0" }}>
          {rows.length === 0 ? (
            <div style={{ padding: "24px 18px", color: "var(--cb-text-faint)", fontSize: 13, textAlign: "center" }}>Nothing logged for this exercise yet.</div>
          ) : (
            rows.map((r, i) => {
              const wDisplay = r.log.w != null ? lbToDisplayRaw(r.log.w, unit) : null;
              const label = r.week === 16 ? (TAPER_LABELS_SORTED[r.day - 1] || "").replace(/ from Competition/i, "") : `Week ${r.week} · Day ${r.day}`;
              return (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 18px", borderBottom: "1px solid var(--cb-border-2)", gap: 10 }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 13, color: "var(--cb-text-secondary)" }}>{label}</div>
                    {r.entry.swappedFrom && (
                      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "var(--cb-blue)", marginTop: 2 }}>
                        ⇄ Swapped from {r.entry.swappedFrom}{r.entry.swapNote ? ` (${r.entry.swapNote})` : ""}
                      </div>
                    )}
                    {r.date && <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "var(--cb-text-faint)", marginTop: 2 }}>{r.date}</div>}
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    {wDisplay != null || r.log.r != null || r.log.rpe != null ? (
                      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, color: "var(--cb-accent)" }}>
                        {wDisplay != null ? `${wDisplay} ${unitLabel(unit)}` : "—"}
                        {r.log.r != null ? ` × ${r.log.r}` : ""}
                        {r.log.rpe != null ? ` @${r.log.rpe}` : ""}
                      </div>
                    ) : (
                      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, color: "var(--cb-text-faint)" }}>Checked off, no data</div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================= CALENDAR VIEW ============================= */
function CalendarView({ sessions, loadingData, onJumpToSession }) {
  const dateIndex = useMemo(() => {
    const idx = {};
    for (const key of Object.keys(sessions)) {
      const [weekStr, dayStr] = key.split(":");
      const session = sessions[key];
      if (!session.date) continue;
      if (!idx[session.date]) idx[session.date] = [];
      idx[session.date].push({ week: Number(weekStr), day: Number(dayStr) });
    }
    return idx;
  }, [sessions]);

  const mostRecentDate = useMemo(() => {
    const dates = Object.keys(dateIndex).sort();
    return dates.length ? dates[dates.length - 1] : null;
  }, [dateIndex]);

  const [viewMonth, setViewMonth] = useState(() => {
    const d = new Date();
    return { y: d.getFullYear(), m: d.getMonth() };
  });
  const [initialized, setInitialized] = useState(false);
  useEffect(() => {
    if (!initialized && !loadingData) {
      if (mostRecentDate) {
        const d = new Date(mostRecentDate + "T00:00:00");
        setViewMonth({ y: d.getFullYear(), m: d.getMonth() });
      }
      setInitialized(true);
    }
  }, [initialized, loadingData, mostRecentDate]);

  const monthName = new Date(viewMonth.y, viewMonth.m, 1).toLocaleString("default", { month: "long", year: "numeric" });
  const firstDow = new Date(viewMonth.y, viewMonth.m, 1).getDay();
  const daysInMonth = new Date(viewMonth.y, viewMonth.m + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDow; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const changeMonth = (delta) => {
    setViewMonth((cur) => {
      let m = cur.m + delta;
      let y = cur.y;
      if (m < 0) {
        m = 11;
        y -= 1;
      } else if (m > 11) {
        m = 0;
        y += 1;
      }
      return { y, m };
    });
  };

  return (
    <div style={{ marginTop: 18 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <button onClick={() => changeMonth(-1)} style={{ background: "transparent", border: "1px solid var(--cb-border-strong)", borderRadius: 6, color: "var(--cb-text-secondary)", padding: "10px 16px", fontSize: 20, lineHeight: 1, cursor: "pointer" }}>
          ‹
        </button>
        <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 15, fontWeight: 600, color: "var(--cb-accent)", textTransform: "uppercase", letterSpacing: "0.04em" }}>{monthName}</div>
        <button onClick={() => changeMonth(1)} style={{ background: "transparent", border: "1px solid var(--cb-border-strong)", borderRadius: 6, color: "var(--cb-text-secondary)", padding: "10px 16px", fontSize: 20, lineHeight: 1, cursor: "pointer" }}>
          ›
        </button>
      </div>
      {loadingData ? (
        <div style={{ color: "var(--cb-text-faint)", fontSize: 13, padding: 20 }}>Loading sessions…</div>
      ) : (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4, marginBottom: 4 }}>
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <div key={i} style={{ textAlign: "center", fontSize: 10, color: "var(--cb-text-faint)", fontFamily: "'IBM Plex Mono', monospace" }}>
                {d}
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 }}>
            {cells.map((day, i) => {
              if (day == null) return <div key={i} />;
              const dateStr = `${viewMonth.y}-${String(viewMonth.m + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
              const matches = dateIndex[dateStr];
              const isToday = dateStr === todayISO();
              return (
                <div
                  key={i}
                  onClick={() => matches && matches[0] && onJumpToSession(matches[0].week, matches[0].day)}
                  title={matches ? `${matches.length} session${matches.length > 1 ? "s" : ""} logged` : undefined}
                  style={{
                    aspectRatio: "1",
                    borderRadius: 6,
                    border: isToday ? "1px solid var(--cb-rust)" : "1px solid var(--cb-border)",
                    background: matches ? "rgba(200,85,61,0.22)" : "transparent",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: matches ? "pointer" : "default",
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: 12,
                    color: matches ? "var(--cb-accent)" : "var(--cb-text-faint)",
                  }}
                >
                  {day}
                  {matches && <div style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--cb-rust)", marginTop: 2 }} />}
                </div>
              );
            })}
          </div>
          {!mostRecentDate && (
            <div style={{ marginTop: 16, color: "var(--cb-text-faint)", fontSize: 13, textAlign: "center", border: "1px dashed var(--cb-border-strong)", borderRadius: 6, padding: 20 }}>
              No completed sessions have a date yet — mark a set done in the Log tab to get started.
            </div>
          )}
        </>
      )}
    </div>
  );
}

/* ============================= MAIN APP ============================= */
export default function CalgaryBarbellApp() {
  const [mode, setMode] = useState("overview"); // overview | log | calendar | insights | exercises
  const [activeProgram, setActiveProgram] = useState("cbb_v1"); // "cbb_v1" | "brogains_v1"
  const [phase, setPhase] = useState("Weeks 1-4");
  const [week, setWeek] = useState("1");
  const [day, setDay] = useState("1");
  const [taperLabel, setTaperLabel] = useState(TAPER_LABELS_SORTED[0]);
  const [amrapModal, setAmrapModal] = useState(null); // { lift, weightKg, reps }

  const [maxesLb, setMaxesLb] = useState(PROGRAM_DATA.trainingMaxes.maxes);
  const [roundToLb, setRoundToLb] = useState(PROGRAM_DATA.trainingMaxes.round_to || 5);
  const [roundToKg, setRoundToKg] = useState(2.5);
  const [unit, setUnit] = useState("lb");
  const [barType, setBarType] = useState("standard");
  const [startDate, setStartDate] = useState("");
  const [theme, setTheme] = useState("dark");
  const [timerNotifications, setTimerNotifications] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const settingsRef = useRef(null);

  useEffect(() => {
    if (!settingsOpen) return;
    const handlePointerDown = (e) => {
      if (settingsRef.current && !settingsRef.current.contains(e.target)) {
        setSettingsOpen(false);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [settingsOpen]);
  const [settingsLoaded, setSettingsLoaded] = useState(false);

  const [session, setSession] = useState(EMPTY_SESSION());
  const [expandedIdx, setExpandedIdx] = useState(null);
  const [timer, setTimer] = useState(null); // { label, endAt, duration }
  const [showWorkoutComplete, setShowWorkoutComplete] = useState(false);
  const [allSessions, setAllSessions] = useState({}); // "week:day" -> session, across the whole program
  const [archives, setArchives] = useState([]); // saved program archives
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [historyExercise, setHistoryExercise] = useState(null); // exercise name for drill-down modal
  const [swapIdx, setSwapIdx] = useState(null); // exercise index open in SwapExerciseModal
  const [programEditorOpen, setProgramEditorOpen] = useState(false);
  const [programOverrides, setProgramOverrides] = useState({});
  const [customPrograms, setCustomPrograms] = useState({});
  const [customDescriptions, setCustomDescriptions] = useState({});
  const [pendingExerciseSearch, setPendingExerciseSearch] = useState(""); // seeds the Exercises tab search box when linked from the Log tab
  const didInitialJump = useRef(false);

  const programRegistry = useMemo(() => buildProgramRegistry(programOverrides, customPrograms), [programOverrides, customPrograms]);
  const prog = getProgramMeta(activeProgram, programRegistry);
  const programSequence = useMemo(() => buildProgramSequence(prog.id, programRegistry), [prog.id, programRegistry]);
  const nextWorkout = useMemo(() => computeNextWorkout(allSessions, activeProgram, programRegistry), [allSessions, activeProgram, programRegistry]);
  const knownExercises = useMemo(() => collectKnownExercises(allSessions, archives, activeProgram, programRegistry), [allSessions, archives, activeProgram, programRegistry]);

  /* All-time heaviest logged weight per exercise — scans live sessions AND all archives.
     Used to flag a set in the Log tab as an all-time PB the moment it ties or beats it. */
  const exerciseBestWeightLb = useMemo(() => computeAllTimeBestWeights(allSessions, archives, activeProgram, programRegistry), [allSessions, archives, activeProgram, programRegistry]);
  /* Current-program heaviest — live sessions only. Used for the current-program gold medal. */
  const exerciseCurrentProgramBestLb = useMemo(() => computeCurrentProgramBestWeights(allSessions, activeProgram, programRegistry), [allSessions, activeProgram, programRegistry]);

  const isTaper = prog.hasTaper && phase === "Taper Week";
  const absWeek = isTaper ? 16 : Number(week);
  const absDay = isTaper ? TAPER_LABELS_SORTED.indexOf(taperLabel) + 1 : Number(day);
  const baseEntries = prog.getEntries(absWeek, absDay);
  const entries = useMemo(() => resolveSessionEntries(baseEntries, session), [baseEntries, session]);
  const skey = sessionKey(absWeek, absDay);

  /* ---- load settings & session history together so initial jump knows activeProgram ---- */
  useEffect(() => {
    (async () => {
      const [saved, map, savedArchives, savedOverrides, savedCustom, savedDescriptions, savedTimer] = await Promise.all([
        storageGet("settings", null),
        loadAllSessions(),
        loadArchives(),
        storageGet("program_overrides", {}),
        storageGet("custom_programs", {}),
        storageGet("custom_descriptions", {}),
        storageGet("rest_timer", null),
      ]);
      const initRegistry = buildProgramRegistry(savedOverrides || {}, savedCustom || {});
      setProgramOverrides(savedOverrides || {});
      setCustomPrograms(savedCustom || {});
      setCustomDescriptions(savedDescriptions || {});
      if (savedTimer && typeof savedTimer.endAt === "number" && Date.now() - savedTimer.endAt < 15 * 60 * 1000) {
        setTimer(savedTimer);
      } else if (savedTimer) {
        persistRestTimer(null);
      }
      let loadedProgram = "cbb_v1";
      if (saved) {
        if (saved.maxesLb) setMaxesLb(saved.maxesLb);
        if (saved.roundToLb) setRoundToLb(saved.roundToLb);
        if (saved.roundToKg) setRoundToKg(saved.roundToKg);
        if (saved.unit) setUnit(saved.unit);
        if (saved.barType) setBarType(saved.barType);
        if (saved.startDate) setStartDate(saved.startDate);
        if (saved.theme) setTheme(saved.theme);
        if (typeof saved.timerNotifications === "boolean") setTimerNotifications(saved.timerNotifications);
        if (saved.activeProgram && initRegistry[saved.activeProgram]) {
          loadedProgram = saved.activeProgram;
          setActiveProgram(loadedProgram);
        }
      } else if (typeof window !== "undefined" && window.matchMedia) {
        try {
          if (window.matchMedia("(prefers-color-scheme: light)").matches) setTheme("light");
        } catch (e) {
          /* matchMedia unavailable — keep the dark default */
        }
      }
      setSettingsLoaded(true);
      setAllSessions(map);
      setArchives(savedArchives || []);
      setLoadingHistory(false);
      if (!didInitialJump.current) {
        didInitialJump.current = true;
        const loadedProg = getProgramMeta(loadedProgram, initRegistry);
        const next = computeNextWorkout(map, loadedProgram, initRegistry);
        if (next) {
          const targetPhase = loadedProg.weekToPhase(next.week);
          if (targetPhase) {
            setPhase(targetPhase);
            if (loadedProg.hasTaper && targetPhase === "Taper Week") setTaperLabel(TAPER_LABELS_SORTED[next.day - 1]);
            else {
              setWeek(String(next.week));
              setDay(String(next.day));
            }
          }
        } else {
          setPhase(loadedProg.phaseOrder[0]);
          setWeek("1");
          setDay(String(loadedProg.daysList[0]));
        }
      }
    })();
  }, []);
  useEffect(() => {
    if (!settingsLoaded) return;
    storageSet("settings", { maxesLb, roundToLb, roundToKg, unit, barType, startDate, theme, timerNotifications, activeProgram });
  }, [maxesLb, roundToLb, roundToKg, unit, barType, startDate, theme, timerNotifications, activeProgram, settingsLoaded]);

  /* ---- load session whenever the viewed day changes ---- */
  useEffect(() => {
    let cancelled = false;
    setExpandedIdx(null);
    setSwapIdx(null);
    setShowWorkoutComplete(false);
    (async () => {
      const saved = await storageGet(skey, null);
      if (!cancelled) setSession(saved || EMPTY_SESSION());
    })();
    return () => {
      cancelled = true;
    };
  }, [skey]);

  const persistSession = useCallback(
    (next) => {
      setSession(next);
      storageSet(skey, next);
      setAllSessions((prev) => ({ ...prev, [`${absWeek}:${absDay}`]: next }));
    },
    [skey, absWeek, absDay]
  );

  const triggerAmrap = useCallback(
    (idx, customLog) => {
      const entry = entries[idx];
      if (!entry || entry.type !== "amrap" || !entry.lift) return;
      const curLog = customLog || session.logs?.[idx] || {};
      const reps = Number(curLog.r);
      if (!reps || reps <= 0) return;
      const presc = prescribedValues(entry, maxesLb, unit, roundToLb, roundToKg);
      const weightLb = curLog.w != null ? curLog.w : presc.w;
      if (!weightLb || weightLb <= 0) return;
      if (curLog.w == null) {
        persistSession({ ...session, logs: { ...session.logs, [idx]: { ...curLog, w: weightLb } } });
      }
      setAmrapModal({ lift: entry.lift, weightLb, reps });
    },
    [entries, session, maxesLb, unit, roundToLb, roundToKg, persistSession]
  );

  const toggleSet = useCallback(
    (idx, setIdx) => {
      const entry = entries[idx];
      const cur = getSetStates(entry, session, idx);
      const next = cur.slice();
      const nowChecked = !next[setIdx];
      next[setIdx] = nowChecked;
      const nextSession = { ...session, completion: { ...session.completion, [idx]: next } };
      if (next.every(Boolean) && !nextSession.date) nextSession.date = todayISO();
      const wasComplete = isDayComplete(entries, session);
      const willCompleteWorkout = !wasComplete && isDayComplete(entries, nextSession);
      persistSession(nextSession);
      if (nowChecked && !willCompleteWorkout) {
        const restSec = Number(entry?.rest);
        if (restSec) {
          primeAudioCtx();
          const nextTimer = { label: entry.exercise, endAt: Date.now() + restSec * 1000, duration: restSec };
          setTimer(nextTimer);
          persistRestTimer(nextTimer);
        }
      }
      if (nowChecked && entry?.type === "amrap" && next.every(Boolean)) {
        const curLog = nextSession.logs?.[idx];
        if (curLog && curLog.r > 0) {
          triggerAmrap(idx, curLog);
        }
      }
      if (willCompleteWorkout) {
        setShowWorkoutComplete(true);
      }
    },
    [session, persistSession, entries, triggerAmrap]
  );

  const toggleManualComplete = useCallback(() => {
    const wasComplete = isDayComplete(entries, session);
    const nextSession = { ...session, manuallyCompleted: !session.manuallyCompleted };
    if (nextSession.manuallyCompleted && !nextSession.date) nextSession.date = todayISO();
    const willBeComplete = isDayComplete(entries, nextSession);
    persistSession(nextSession);
    if (!wasComplete && willBeComplete) {
      setShowWorkoutComplete(true);
    }
  }, [session, persistSession, entries]);

  const updateLog = useCallback(
    (idx, log) => {
      persistSession({ ...session, logs: { ...session.logs, [idx]: log } });
    },
    [session, persistSession]
  );

  const updateNotes = useCallback(
    (notes) => {
      persistSession({ ...session, notes });
    },
    [session, persistSession]
  );

  const updateDate = useCallback(
    (date) => {
      persistSession({ ...session, date });
    },
    [session, persistSession]
  );

  const saveSwap = useCallback(
    (idx, swapObj, clearLogged) => {
      const nextSwaps = { ...(session.swaps || {}), [idx]: swapObj };
      const nextLogs = { ...(session.logs || {}) };
      const nextCompletion = { ...(session.completion || {}) };
      if (clearLogged) {
        delete nextLogs[idx];
        delete nextCompletion[idx];
      }
      persistSession({ ...session, swaps: nextSwaps, logs: nextLogs, completion: nextCompletion });
      setSwapIdx(null);
    },
    [session, persistSession]
  );

  const revertSwap = useCallback(
    (idx) => {
      if (!session.swaps || !session.swaps[idx]) return;
      const nextSwaps = { ...session.swaps };
      delete nextSwaps[idx];
      persistSession({ ...session, swaps: nextSwaps });
      setSwapIdx(null);
    },
    [session, persistSession]
  );

  /* ---- keep week/day valid when phase changes ---- */
  useEffect(() => {
    if (!isTaper) {
      const weeks = [];
      for (let w = 1; w <= prog.weeksCount; w++) {
        if (prog.weekToPhase(w) === phase) weeks.push(String(w));
      }
      if (weeks.length && !weeks.includes(week)) setWeek(weeks[0]);
    }
    // eslint-disable-next-line
  }, [phase, activeProgram, prog]);
  useEffect(() => {
    if (!isTaper) {
      const days = prog.daysList
        .filter((d) => prog.getEntries(week, d).length > 0)
        .map((d) => String(d));
      if (days.length && !days.includes(day)) setDay(days[0]);
      else if (!days.length && Number(day) > prog.daysList.length) setDay(String(prog.daysList[0] || 1));
    }
    // eslint-disable-next-line
  }, [phase, week, activeProgram, prog]);

  const doneCount = entries.filter((entry, i) => {
    const st = getSetStates(entry, session, i);
    return st.length > 0 && st.every(Boolean);
  }).length;
  const total = entries.length;
  const pctDone = total ? Math.round((doneCount / total) * 100) : 0;



  const viewExerciseInExercisesTab = (exerciseName) => {
    setPendingExerciseSearch(exerciseName);
    setMode("exercises");
  };

  /* ---- Archive & Start Fresh ---- */
  const handleArchive = useCallback(async () => {
    const name = window.prompt(
      `Name this archive (e.g. "${prog.eyebrow} — ${new Date().toLocaleString("en-US", { month: "short", year: "numeric" })}"):`,
      prog.archiveDefault
    );
    if (name == null) return; // user cancelled
    const trimmed = name.trim() || "Archived Program";
    const confirmed = window.confirm(
      `Archive "${trimmed}" and start fresh?\n\nYour session history and training maxes will be saved, then the app will reset for a new program. This cannot be undone.`
    );
    if (!confirmed) return;

    // Build archive snapshot
    const now = new Date().toISOString();
    const archive = {
      id: now,
      name: trimmed,
      archivedAt: now.slice(0, 10),
      settings: { maxesLb, unit, barType, roundToLb, roundToKg, startDate, activeProgram },
      programSnapshot: exportProgramSnapshot(prog),
      sessions: { ...allSessions },
    };

    // Persist archive
    await saveArchive(archive);

    // Clear all session keys and active rest timer from localStorage
    const sessionKeys = await storageListPrefix("session:");
    for (const k of sessionKeys) {
      localStorage.removeItem("cbb_" + k);
    }
    persistRestTimer(null);

    // Reset settings: clear maxes and startDate, keep preferences
    const defaultMaxes = prog.data.trainingMaxes.maxes;
    await storageSet("settings", { maxesLb: defaultMaxes, unit, barType, roundToLb, roundToKg, startDate: "", theme, timerNotifications, activeProgram });

    // Reload so all state is fully fresh
    window.location.reload();
  }, [allSessions, maxesLb, unit, barType, roundToLb, roundToKg, startDate, theme, timerNotifications, activeProgram, prog]);

  /* ---- Switch Active Program ---- */
  const handleSwitchProgram = useCallback(async (newProgram, registryOverride = null, skipConfirm = false) => {
    const reg = registryOverride || programRegistry;
    if (newProgram === activeProgram || !reg[newProgram]) return;
    const nextProg = getProgramMeta(newProgram, reg);
    const hasLoggedSessions = Object.values(allSessions).some(
      (s) => s && (Object.keys(s.completion || {}).length > 0 || Object.keys(s.logs || {}).length > 0 || s.manuallyCompleted)
    );
    const msg = hasLoggedSessions
      ? `Switch to ${nextProg.eyebrow} (${nextProg.title})?\n\nYour current sessions will be archived and you will start fresh on the new program.`
      : `Switch to ${nextProg.eyebrow} (${nextProg.title})?\n\nTraining maxes will be set to the program defaults (editable in Settings).`;
    if (!skipConfirm && !window.confirm(msg)) return;

    if (hasLoggedSessions) {
      const now = new Date().toISOString();
      await saveArchive({
        id: now,
        name: `${prog.archiveDefault} — ${now.slice(0, 10)}`,
        archivedAt: now.slice(0, 10),
        settings: { maxesLb, unit, barType, roundToLb, roundToKg, startDate, activeProgram },
        programSnapshot: exportProgramSnapshot(prog),
        sessions: { ...allSessions },
      });
    }

    const sessionKeys = await storageListPrefix("session:");
    for (const k of sessionKeys) {
      localStorage.removeItem("cbb_" + k);
    }
    persistRestTimer(null);

    const nextMaxes = nextProg.data.trainingMaxes.maxes;
    await storageSet("settings", {
      maxesLb: nextMaxes,
      unit,
      barType,
      roundToLb,
      roundToKg,
      startDate: "",
      theme,
      timerNotifications,
      activeProgram: newProgram,
    });

    window.location.reload();
  }, [activeProgram, programRegistry, allSessions, maxesLb, unit, barType, roundToLb, roundToKg, startDate, theme, timerNotifications, prog]);

  /* ---- Program Editor Handlers ---- */
  const handleSaveEditedProgram = useCallback(async (cleanDef, remappedSessions, activateAfter = false) => {
    let nextOverrides = programOverrides;
    let nextCustom = customPrograms;
    if (cleanDef.isBuiltin) {
      nextOverrides = { ...programOverrides, [cleanDef.id]: cleanDef };
      setProgramOverrides(nextOverrides);
      await storageSet("program_overrides", nextOverrides);
    } else {
      nextCustom = { ...customPrograms, [cleanDef.id]: cleanDef };
      setCustomPrograms(nextCustom);
      await storageSet("custom_programs", nextCustom);
    }

    const remappedKeys = Object.keys(remappedSessions || {});
    if (remappedKeys.length > 0) {
      await Promise.all(remappedKeys.map((k) => storageSet(`session:${k}`, remappedSessions[k])));
      setAllSessions((prev) => ({ ...prev, ...remappedSessions }));
      const curKey = `${absWeek}:${absDay}`;
      if (remappedSessions[curKey]) setSession(remappedSessions[curKey]);
    }

    if (cleanDef.id === activeProgram && !activateAfter) {
      const clampedW = Math.min(absWeek, cleanDef.weeksCount);
      const clampedD = Math.min(absDay, cleanDef.daysPerWeek);
      if (clampedW !== absWeek) setWeek(String(clampedW));
      if (clampedD !== absDay) setDay(String(clampedD));
      const nextMeta = buildProgramMeta(cleanDef, cleanDef.isBuiltin);
      const nextPhase = nextMeta.weekToPhase(clampedW);
      if (nextPhase) setPhase(nextPhase);
    }

    if (activateAfter && cleanDef.id !== activeProgram) {
      const nextReg = buildProgramRegistry(nextOverrides, nextCustom);
      await handleSwitchProgram(cleanDef.id, nextReg, false);
    }
  }, [programOverrides, customPrograms, absWeek, absDay, activeProgram, handleSwitchProgram]);

  const handleResetBuiltinProgram = useCallback(async (id) => {
    const nextOverrides = { ...programOverrides };
    delete nextOverrides[id];
    setProgramOverrides(nextOverrides);
    await storageSet("program_overrides", nextOverrides);
  }, [programOverrides]);

  const handleCreateCustomProgram = useCallback(async (newDef) => {
    const nextCustom = { ...customPrograms, [newDef.id]: newDef };
    setCustomPrograms(nextCustom);
    await storageSet("custom_programs", nextCustom);
  }, [customPrograms]);

  const handleDeleteCustomProgram = useCallback(async (id) => {
    const nextCustom = { ...customPrograms };
    delete nextCustom[id];
    setCustomPrograms(nextCustom);
    await storageSet("custom_programs", nextCustom);
    if (id === activeProgram) {
      const nextReg = buildProgramRegistry(programOverrides, nextCustom);
      await handleSwitchProgram("cbb_v1", nextReg, true);
    }
  }, [customPrograms, activeProgram, programOverrides, handleSwitchProgram]);

  const handleSaveCustomDescription = useCallback(async (exName, desc) => {
    const next = { ...customDescriptions };
    if (desc) next[exName] = desc;
    else delete next[exName];
    setCustomDescriptions(next);
    await storageSet("custom_descriptions", next);
  }, [customDescriptions]);

  /* Swipe left/right anywhere in the tab content area switches between the
     5 main tabs, in NAV_TABS order. The content follows the finger in real
     time rather than snapping instantly, with light resistance at the first
     and last tab, and either finishes the transition (sliding the new tab
     in from the opposite edge) or springs back if released short of the
     commit threshold. Guarded so it doesn't fire while a modal/overlay is
     open, and bails out to normal scrolling the moment a gesture turns out
     to be more vertical than horizontal. */
  const touchStartRef = useRef(null);
  const contentRef = useRef(null);
  const swipeBlocked = settingsOpen || !!historyExercise || showWorkoutComplete || !!amrapModal || swapIdx != null || programEditorOpen;
  const [dragX, setDragX] = useState(0);
  const [dragAnimating, setDragAnimating] = useState(false);

  const handleContentTouchStart = (e) => {
    if (swipeBlocked || dragAnimating || e.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    /* If the touch starts inside any element that itself scrolls horizontally
       (e.g. a scrollable chart wrapper), don't capture it for tab-switching —
       let the element handle its own horizontal scroll instead. */
    let el = e.target;
    while (el && el !== contentRef.current) {
      if (el.scrollWidth > el.clientWidth + 2) {
        touchStartRef.current = null;
        return;
      }
      el = el.parentElement;
    }
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, lock: null };
  };

  const handleContentTouchMove = (e) => {
    const start = touchStartRef.current;
    if (!start || swipeBlocked) return;
    const touch = e.touches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (start.lock == null) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      start.lock = Math.abs(dx) > Math.abs(dy) * 1.3;
      if (!start.lock) {
        touchStartRef.current = null;
        return;
      }
    }
    if (!start.lock) return;
    const currentIndex = NAV_TABS.findIndex((t) => t.value === mode);
    let next = dx;
    if (currentIndex === 0 && dx > 0) next = dx * 0.55;
    if (currentIndex === NAV_TABS.length - 1 && dx < 0) next = dx * 0.55;
    setDragX(next);
  };

  const handleContentTouchEnd = () => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || !start.lock) {
      if (dragX !== 0) setDragX(0);
      return;
    }
    const width = (contentRef.current && contentRef.current.clientWidth) || 320;
    const commit = Math.abs(dragX) > width * 0.28;
    const currentIndex = NAV_TABS.findIndex((t) => t.value === mode);
    const direction = dragX < 0 ? 1 : -1; // dragging left reveals the next tab
    const targetIndex = currentIndex + direction;
    const canCommit = commit && targetIndex >= 0 && targetIndex < NAV_TABS.length;

    if (!canCommit) {
      setDragAnimating(true);
      setDragX(0);
      setTimeout(() => setDragAnimating(false), 320);
      return;
    }

    setDragAnimating(true);
    setDragX(-direction * width);
    setTimeout(() => {
      setMode(NAV_TABS[targetIndex].value);
      setDragAnimating(false);
      setDragX(direction * width);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setDragAnimating(true);
          setDragX(0);
          setTimeout(() => setDragAnimating(false), 320);
        });
      });
    }, 260);
  };

  const jumpToDayFromOverview = (d) => {
    if (isTaper) setTaperLabel(TAPER_LABELS_SORTED[d - 1]);
    else setDay(String(d));
    setMode("log");
  };

  const jumpToSession = (targetWeek, targetDay) => {
    const targetPhase = prog.weekToPhase(targetWeek);
    if (!targetPhase) return;
    setMode("log");
    setPhase(targetPhase);
    if (prog.hasTaper && targetPhase === "Taper Week") {
      setTaperLabel(TAPER_LABELS_SORTED[targetDay - 1]);
    } else {
      setWeek(String(targetWeek));
      setDay(String(targetDay));
    }
  };

  const dayIndexInProgram = programSequence.findIndex((pt) => pt.week === absWeek && pt.day === absDay);
  const canStepDay = (delta) => {
    const idx = dayIndexInProgram + delta;
    return dayIndexInProgram !== -1 && idx >= 0 && idx < programSequence.length;
  };
  const stepDay = (delta) => {
    const idx = dayIndexInProgram + delta;
    if (dayIndexInProgram === -1 || idx < 0 || idx >= programSequence.length) return;
    const target = programSequence[idx];
    jumpToSession(target.week, target.day);
  };
  const prevDay = () => stepDay(-1);
  const nextDay = () => stepDay(1);

  const goToWeekOverview = (targetWeek) => {
    const targetPhase = prog.weekToPhase(targetWeek);
    if (!targetPhase) return;
    setPhase(targetPhase);
    if (prog.hasTaper && targetPhase === "Taper Week") {
      setTaperLabel(TAPER_LABELS_SORTED[0]);
    } else {
      setWeek(String(targetWeek));
    }
    setMode("overview");
  };

  const prevWeek = () => goToWeekOverview(Math.max(1, absWeek - 1));
  const nextWeek = () => goToWeekOverview(Math.min(prog.weeksCount, absWeek + 1));

  const exportBackup = async () => {
    const savedSettings = await storageGet("settings", null);
    const sessions = await loadAllSessions();
    const savedArchives = await loadArchives();
    const savedOverrides = await storageGet("program_overrides", {});
    const savedCustom = await storageGet("custom_programs", {});
    const savedDescriptions = await storageGet("custom_descriptions", {});
    const payload = {
      app: "calgary-barbell-16-week",
      version: 2,
      exportedAt: new Date().toISOString(),
      settings: savedSettings,
      sessions,
      archives: savedArchives,
      programOverrides: savedOverrides,
      customPrograms: savedCustom,
      customDescriptions: savedDescriptions,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `calgary-barbell-backup-${todayISO()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const importBackupFile = async (file) => {
    let data;
    try {
      const text = await file.text();
      data = JSON.parse(text);
    } catch (e) {
      window.alert("Could not read that file — make sure it's a backup exported from this app.");
      return;
    }
    if (!data || typeof data !== "object" || (!data.sessions && !data.settings)) {
      window.alert("That file doesn't look like a valid backup for this app.");
      return;
    }
    const proceed = window.confirm("Importing will overwrite the current data on this device with the contents of this backup. Continue?");
    if (!proceed) return;
    if (data.settings) await storageSet("settings", data.settings);
    if (data.sessions && typeof data.sessions === "object") {
      for (const key of Object.keys(data.sessions)) {
        await storageSet(`session:${key}`, data.sessions[key]);
      }
    }
    if (Array.isArray(data.archives)) await storageSet("archives", data.archives);
    if (data.programOverrides && typeof data.programOverrides === "object") await storageSet("program_overrides", data.programOverrides);
    if (data.customPrograms && typeof data.customPrograms === "object") await storageSet("custom_programs", data.customPrograms);
    if (data.customDescriptions && typeof data.customDescriptions === "object") await storageSet("custom_descriptions", data.customDescriptions);
    window.alert("Backup imported. The app will now reload.");
    window.location.reload();
  };

  return (
    <div
      style={{
        fontFamily: "'IBM Plex Mono', monospace",
        background: "var(--cb-bg)",
        color: "var(--cb-text-primary)",
        borderRadius: 8,
        position: "relative",
        maxWidth: "100%",
        width: "100%",
        boxSizing: "border-box",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        height: "100vh",
      }}
      className={`cb-app${theme === "light" ? " cb-theme-light" : ""}`}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
        * { box-sizing: border-box; }
        input[type=number]::-webkit-inner-spin-button { opacity: 1; }
        input[type=date] { color-scheme: dark; }
        .cb-theme-light input[type=date] { color-scheme: light; }

        .cb-app {
          --cb-bg: #141311;
          --cb-surface: #1a1815;
          --cb-surface-2: #211f1c;
          --cb-border: #2a2824;
          --cb-border-strong: #3a3733;
          --cb-border-muted: #5a564d;
          --cb-border-2: #232120;
          --cb-text-primary: #f2ede4;
          --cb-text-secondary: #c9c2b6;
          --cb-text-muted: #a89f90;
          --cb-text-muted-2: #8a8378;
          --cb-text-faint: #726b5f;
          --cb-accent: #e8d9c5;
          --cb-text-on-accent: #1c1a17;
          --cb-rust: #c8553d;
          --cb-blue: #3d7ea6;
          --cb-gold: #e0a458;
          --cb-green: #4a8752;
          --cb-green-light: #7fae7a;
          --cb-green-text: #a8d4a0;
          --cb-text-on-green: #0f1710;
          --cb-medal-gold: #d4af37;
          --cb-medal-ribbon: #8a6d1f;
          --cb-rust-light-text: #e8b199;
        }
        .cb-app.cb-theme-light {
          --cb-bg: #f5f1e8;
          --cb-surface: #ffffff;
          --cb-surface-2: #efe8da;
          --cb-border: #e3ddd0;
          --cb-border-strong: #cfc6b4;
          --cb-border-muted: #b0a68f;
          --cb-border-2: #e8e2d5;
          --cb-text-primary: #1c1a17;
          --cb-text-secondary: #45403a;
          --cb-text-muted: #6b6459;
          --cb-text-muted-2: #7a7266;
          --cb-text-faint: #948c7d;
          --cb-accent: #a8432e;
          --cb-text-on-accent: #fbf8f2;
          --cb-rust: #b8492f;
          --cb-blue: #2f688a;
          --cb-gold: #b9812f;
          --cb-green: #3f7546;
          --cb-green-light: #6ea369;
          --cb-green-text: #2f6b37;
          --cb-text-on-green: #f7f3ec;
          --cb-medal-gold: #c49a2e;
          --cb-medal-ribbon: #7a5f1a;
          --cb-rust-light-text: #8a3d26;
        }

        .cb-app { height: 100vh; }
        @supports (height: 100dvh) {
          .cb-app { height: 100dvh; }
        }
        .cb-scroll-pane { overflow-y: auto; -webkit-overflow-scrolling: touch; }

        @keyframes cbRestPulse {
          0%, 100% { box-shadow: 0 -6px 28px rgba(0,0,0,0.6), 0 -2px 22px rgba(200,85,61,0.25); }
          50% { box-shadow: 0 -6px 28px rgba(0,0,0,0.6), 0 -4px 34px rgba(200,85,61,0.55); }
        }
        @keyframes cbRestUrgentPulse {
          0%, 100% { box-shadow: 0 -6px 28px rgba(0,0,0,0.6), 0 -2px 22px rgba(224,164,88,0.35); }
          50% { box-shadow: 0 -6px 28px rgba(0,0,0,0.6), 0 -5px 42px rgba(224,164,88,0.8); }
        }
        @keyframes cbRestFlash {
          0%, 100% { background: rgba(15,23,16,0.97); }
          50% { background: rgba(50,90,55,0.97); }
        }

        @media (max-width: 480px) {
          .cb-topbar { padding: 14px 10px 0 !important; }
          .cb-content { padding: 0 10px !important; }
          .cb-title-eyebrow { font-size: 10px !important; letter-spacing: 0.18em !important; }
          .cb-title-main { font-size: 21px !important; }
          .cb-header { flex-wrap: nowrap !important; align-items: center !important; }
          .cb-row { padding: 12px 10px !important; }
          .cb-expand-panel { padding-left: 12px !important; gap: 10px !important; }
          .cb-settings-panel { width: calc(100vw - 56px) !important; max-width: 290px !important; }
          .cb-pr-grid { grid-template-columns: 1fr !important; }
          .cb-tabnav-desktop { display: none !important; }
          .cb-tabnav-mobile { display: grid !important; }
          .cb-set-box { width: 40px !important; height: 40px !important; border-radius: 6px !important; }
          .cb-set-box svg { width: 18px !important; height: 18px !important; }
          .cb-set-box span { font-size: 13px !important; }
          .cb-row-bottom { gap: 18px !important; }
          .cb-row-bottom > div:last-child { gap: 14px !important; }
          .cb-icon-btn { width: 40px !important; height: 40px !important; }
          .cb-clear-btn { width: 42px !important; height: 42px !important; }
        }
      `}</style>

      <div className="cb-topbar" style={{ flexShrink: 0, padding: "22px 18px 0" }}>
      <div className="cb-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative", flexWrap: "wrap", rowGap: 10 }}>
        <div style={{ minWidth: 0 }}>
          <div className="cb-title-eyebrow" style={{ fontFamily: "'Oswald', sans-serif", fontSize: 11, letterSpacing: "0.25em", color: "var(--cb-rust)", textTransform: "uppercase" }}>
            {prog.eyebrow}
          </div>
          <div className="cb-title-main" style={{ fontFamily: "'Oswald', sans-serif", fontSize: 30, fontWeight: 700, letterSpacing: "0.01em", color: "var(--cb-text-primary)", lineHeight: 1.1 }}>
            {prog.title}
          </div>
        </div>
        <div className="cb-header-actions" style={{ display: "flex", alignItems: "center", gap: 8 }}>

          <div ref={settingsRef} style={{ position: "relative" }}>
            <button
              onClick={() => setSettingsOpen((o) => !o)}
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                border: "1px solid var(--cb-border-strong)",
                background: "var(--cb-surface-2)",
                color: "var(--cb-accent)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              aria-label="Training max settings"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06A1.65 1.65 0 004.6 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06A1.65 1.65 0 009 4.6a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
              </svg>
            </button>
            <SettingsPanel
              maxesLb={maxesLb}
              roundToLb={roundToLb}
              roundToKg={roundToKg}
              unit={unit}
              barType={barType}
              startDate={startDate}
              theme={theme}
              timerNotifications={timerNotifications}
              activeProgram={activeProgram}
              programRegistry={programRegistry}
              onSwitchProgram={handleSwitchProgram}
              onOpenProgramEditor={() => setProgramEditorOpen(true)}
              onChange={(patch) => {
                if ("maxesLb" in patch) setMaxesLb(patch.maxesLb);
                if ("roundToLb" in patch) setRoundToLb(patch.roundToLb);
                if ("roundToKg" in patch) setRoundToKg(patch.roundToKg);
                if ("unit" in patch) setUnit(patch.unit);
                if ("barType" in patch) setBarType(patch.barType);
                if ("startDate" in patch) setStartDate(patch.startDate);
                if ("theme" in patch) setTheme(patch.theme);
                if ("timerNotifications" in patch) setTimerNotifications(patch.timerNotifications);
              }}
              open={settingsOpen}
              onClose={() => setSettingsOpen(false)}
              onExportBackup={exportBackup}
              onImportFile={importBackupFile}
              onArchive={handleArchive}
            />
          </div>
        </div>
      </div>

      {/* Text tabs — shown on regular/desktop widths */}
      <div className="cb-tabnav-desktop" style={{ marginTop: 20, display: "flex", gap: 6, flexWrap: "wrap", rowGap: 10, borderBottom: "1px solid var(--cb-border)", paddingBottom: 10 }}>
        {NAV_TABS.map((m) => (
          <button
            key={m.value}
            onClick={() => setMode(m.value)}
            style={{
              padding: "6px 4px",
              marginRight: 14,
              border: "none",
              borderBottom: mode === m.value ? "2px solid var(--cb-rust)" : "2px solid transparent",
              background: "transparent",
              color: mode === m.value ? "var(--cb-text-primary)" : "var(--cb-text-faint)",
              fontFamily: "'Oswald', sans-serif",
              fontSize: 16,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              cursor: "pointer",
            }}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Icon + label tabs — shown on mobile widths instead of the text row above */}
      <div
        className="cb-tabnav-mobile"
        style={{
          display: "none",
          marginTop: 16,
          gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
          gap: 2,
          borderBottom: "1px solid var(--cb-border)",
          paddingBottom: 8,
        }}
      >
        {NAV_TABS.map((m) => {
          const isActive = mode === m.value;
          return (
            <button
              key={m.value}
              onClick={() => setMode(m.value)}
              aria-label={m.label}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-start",
                gap: 4,
                padding: "8px 2px 8px",
                border: "none",
                borderBottom: isActive ? "2px solid var(--cb-rust)" : "2px solid transparent",
                background: "transparent",
                color: isActive ? "var(--cb-text-primary)" : "var(--cb-text-faint)",
                cursor: "pointer",
                minWidth: 0,
                width: "100%",
              }}
            >
              <NavTabIcon value={m.value} size={26} />
              <span
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: 13,
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.02em",
                  whiteSpace: "nowrap",
                  lineHeight: 1,
                  maxWidth: "100%",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {m.shortLabel}
              </span>
            </button>
          );
        })}
      </div>
      </div>

      <div
        ref={contentRef}
        className="cb-content"
        style={{
          flex: 1,
          minHeight: 0,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          padding: "0 18px",
          transform: dragX ? `translateX(${dragX}px)` : undefined,
          transition: dragAnimating ? "transform 0.32s cubic-bezier(0.22, 1, 0.36, 1)" : "none",
        }}
        onTouchStart={handleContentTouchStart}
        onTouchMove={handleContentTouchMove}
        onTouchEnd={handleContentTouchEnd}
      >
      {mode === "log" && (
        <>
          <div style={{ flexShrink: 0, paddingTop: 16, paddingBottom: 14 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <button
                onClick={prevDay}
                disabled={!canStepDay(-1)}
                style={{ background: "transparent", border: "1px solid var(--cb-border-strong)", borderRadius: 6, color: !canStepDay(-1) ? "var(--cb-border-strong)" : "var(--cb-text-secondary)", padding: "10px 16px", fontSize: 20, lineHeight: 1, cursor: !canStepDay(-1) ? "default" : "pointer" }}
              >
                ‹
              </button>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 18, fontWeight: 600, color: "var(--cb-accent)", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                  {isTaper ? taperLabel.replace(/ from Competition/i, "") : `Day ${day}`}
                </div>
                <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "var(--cb-text-faint)", marginTop: 2 }}>
                  {isTaper ? "Taper Week" : `Week ${week}`}
                </div>
              </div>
              <button
                onClick={nextDay}
                disabled={!canStepDay(1)}
                style={{ background: "transparent", border: "1px solid var(--cb-border-strong)", borderRadius: 6, color: !canStepDay(1) ? "var(--cb-border-strong)" : "var(--cb-text-secondary)", padding: "10px 16px", fontSize: 20, lineHeight: 1, cursor: !canStepDay(1) ? "default" : "pointer" }}
              >
                ›
              </button>
            </div>

            <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--cb-text-faint)", fontFamily: "'Oswald', sans-serif", whiteSpace: "nowrap" }}>
                  Completed
                </span>
                <input
                  type="date"
                  value={session.date || ""}
                  onChange={(e) => updateDate(e.target.value)}
                  style={{
                    padding: "5px 8px",
                    background: "var(--cb-surface)",
                    border: "1px solid var(--cb-border-strong)",
                    borderRadius: 3,
                    color: "var(--cb-text-primary)",
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: 12,
                  }}
                />
              </label>
            </div>

            <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ flex: 1, height: 6, background: "var(--cb-border)", borderRadius: 3, overflow: "hidden" }}>
                <div style={{ width: `${pctDone}%`, height: "100%", background: "var(--cb-rust)", transition: "width 0.2s ease" }} />
              </div>
              <div style={{ fontSize: 12, color: "var(--cb-text-muted-2)", minWidth: 46, textAlign: "right" }}>
                {doneCount}/{total}
              </div>
            </div>
          </div>

          <div className="cb-scroll-pane" style={{ flex: 1, minHeight: 0, paddingBottom: 140 }}>
          <div style={{ marginTop: 16, border: "1px solid var(--cb-border)", borderRadius: 6, overflow: "hidden" }}>
            {entries.length === 0 && (
              <div style={{ padding: 30, textAlign: "center", color: "var(--cb-text-faint)", fontFamily: "'Oswald', sans-serif" }}>
                No exercises logged for this session.
              </div>
            )}
            {entries.map((entry, idx) => (
              <ExerciseRow
                key={idx}
                entry={entry}
                idx={idx}
                setStates={getSetStates(entry, session, idx)}
                onToggleSet={toggleSet}
                log={session.logs[idx] || {}}
                onLogChange={updateLog}
                expanded={expandedIdx === idx}
                onToggleExpand={(i) => setExpandedIdx((cur) => (cur === i ? null : i))}
                maxesLb={maxesLb}
                unit={unit}
                roundToLb={roundToLb}
                roundToKg={roundToKg}
                barType={barType}
                onOpenHistory={setHistoryExercise}
                onViewInExercises={viewExerciseInExercisesTab}
                currentProgramBestLb={exerciseCurrentProgramBestLb[entry.exercise]}
                allTimeBestLb={exerciseBestWeightLb[entry.exercise]}
                onTriggerAmrap={triggerAmrap}
                onOpenSwap={setSwapIdx}
                onRevertSwap={revertSwap}
              />
            ))}
          </div>

          {doneCount < total && (
            <label
              style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 8, cursor: "pointer", userSelect: "none" }}
              onClick={toggleManualComplete}
            >
              <span
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 3,
                  border: `2px solid ${session.manuallyCompleted ? "var(--cb-green)" : "var(--cb-border-muted)"}`,
                  background: session.manuallyCompleted ? "var(--cb-green)" : "transparent",
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {session.manuallyCompleted && (
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--cb-text-on-green)" strokeWidth="4">
                    <path d="M4 12.5l5 5L20 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <span style={{ fontSize: 12, fontFamily: "'IBM Plex Mono', monospace", color: "var(--cb-text-muted)" }}>
                Mark this workout complete without finishing all exercises
              </span>
            </label>
          )}

          <NotesBox value={session.notes || ""} onChange={updateNotes} />
          </div>
        </>
      )}

      {mode === "overview" && (
        <WeekOverview
          week={absWeek}
          activeProgram={activeProgram}
          programRegistry={programRegistry}
          allSessions={allSessions}
          nextWorkout={nextWorkout}
          maxesLb={maxesLb}
          unit={unit}
          roundToLb={roundToLb}
          roundToKg={roundToKg}
          barType={barType}
          onJumpToDay={jumpToDayFromOverview}
          onPrevWeek={prevWeek}
          onNextWeek={nextWeek}
        />
      )}

      {mode === "exercises" && (
        <ExercisesView
          initialSearch={pendingExerciseSearch}
          onConsumeInitialSearch={() => setPendingExerciseSearch("")}
          allSessions={allSessions}
          archives={archives}
          activeProgram={activeProgram}
          programRegistry={programRegistry}
          customDescriptions={customDescriptions}
          startDate={startDate}
          unit={unit}
          loadingData={loadingHistory}
        />
      )}

      {mode === "calendar" && (
        <div className="cb-scroll-pane" style={{ flex: 1, minHeight: 0, paddingTop: 16, paddingBottom: 24 }}>
          <CalendarView sessions={allSessions} loadingData={loadingHistory} onJumpToSession={jumpToSession} />
        </div>
      )}

      {mode === "insights" && (
        <div className="cb-scroll-pane" style={{ flex: 1, minHeight: 0, paddingTop: 16, paddingBottom: 24 }}>
          <InsightsView unit={unit} sessions={allSessions} archives={archives} activeProgram={activeProgram} programRegistry={programRegistry} loadingData={loadingHistory} />
        </div>
      )}
      </div>

      <RestTimerBar
        timer={timer}
        notificationsEnabled={timerNotifications}
        onDismiss={() => {
          setTimer(null);
          persistRestTimer(null);
        }}
        onExtend={() =>
          setTimer((t) => {
            const next = t ? { ...t, endAt: t.endAt + 30000, duration: t.duration + 30 } : t;
            persistRestTimer(next);
            return next;
          })
        }
      />

      {showWorkoutComplete && (
        <WorkoutCompleteOverlay
          label={isTaper ? taperLabel.replace(/ from Competition/i, "") : `Week ${week} · Day ${day}`}
          onBackToOverview={() => {
            setShowWorkoutComplete(false);
            setMode("overview");
          }}
          onDismiss={() => setShowWorkoutComplete(false)}
        />
      )}

      {amrapModal && (
        <AMRAPResultModal
          lift={amrapModal.lift}
          weightLb={amrapModal.weightLb}
          reps={amrapModal.reps}
          currentTMLb={maxesLb[amrapModal.lift] || 0}
          unit={unit}
          roundToKg={roundToKg}
          roundToLb={roundToLb}
          onApply={(newTMLb) => {
            setMaxesLb((prev) => ({ ...prev, [amrapModal.lift]: newTMLb }));
            setAmrapModal(null);
          }}
          onDismiss={() => setAmrapModal(null)}
        />
      )}

      {swapIdx != null && baseEntries[swapIdx] && (
        <SwapExerciseModal
          baseEntry={baseEntries[swapIdx]}
          currentEntry={entries[swapIdx] || baseEntries[swapIdx]}
          knownExercises={knownExercises}
          existingLog={session.logs?.[swapIdx]}
          existingSets={getSetStates(entries[swapIdx] || baseEntries[swapIdx], session, swapIdx)}
          onSave={(swapObj, clearLogged) => saveSwap(swapIdx, swapObj, clearLogged)}
          onRevert={() => revertSwap(swapIdx)}
          onClose={() => setSwapIdx(null)}
        />
      )}

      {programEditorOpen && (
        <ProgramEditorModal
          programRegistry={programRegistry}
          activeProgram={activeProgram}
          allSessions={allSessions}
          knownExercises={knownExercises}
          customDescriptions={customDescriptions}
          onSaveProgram={handleSaveEditedProgram}
          onResetBuiltin={handleResetBuiltinProgram}
          onCreateCustomProgram={handleCreateCustomProgram}
          onDeleteCustomProgram={handleDeleteCustomProgram}
          onSaveDescription={handleSaveCustomDescription}
          onClose={() => setProgramEditorOpen(false)}
        />
      )}

      {historyExercise && (
        <ExerciseHistoryModal
          exercise={historyExercise}
          sessions={allSessions}
          activeProgram={activeProgram}
          programRegistry={programRegistry}
          unit={unit}
          onClose={() => setHistoryExercise(null)}
        />
      )}
    </div>
  );
}
