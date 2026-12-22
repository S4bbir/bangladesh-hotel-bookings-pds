# Bangladesh Hotel Bookings Analytics — PDS Final Project

**Live Interactive Dashboard:** https://bangladesh-hotel-analytics.vercel.app

**Course:** Programming for Data Science (Section A)  
**Team 2:** Imtiaz Ahamad (24-58050-2) · Molla Zahin Hossain (24-60296-3) · Munira Binte Masud (25-60676-1) · Md Sabbir Hossain (25-61192-1)

## Repository Structure

- `dataset_raw/` — Original `Report_1_raw.csv.gz` and `Report_2_raw.csv.gz` (gzip-compressed to fit GitHub's 100 MB limit; readable directly via `pd.read_csv()`).
- `dataset_clean/` — `Report_1_clean.csv.gz` and `Report_2_clean.csv.gz`.
- `notebooks/` — Mid-term and Final Jupyter notebooks (`Hotel Project_mid.ipynb`, `Hotel_Project_final.ipynb`) plus the cleaned dataset split into 4 chunks (`report_chunks/report_part_001.csv` – `004.csv`).
- `reports/` — Mid-term report and Final project report (with live dashboard link).
- `web/` — Next.js 15 interactive analytics dashboard and `/api/predict` room-rate estimator deployed to Vercel.
