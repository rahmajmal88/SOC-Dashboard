
# SOC Alert Monitoring System

**Simulate a Security Operations Center (SOC) with live alerts, filters, and incident reports — built in Angular.**

---

## 🔹 Overview

This is a **Security Operations Center (SOC) dashboard** built with **Angular 21+**, designed to simulate real-world cybersecurity alert monitoring. It showcases **frontend development skills**, dynamic data handling, and a practical understanding of cybersecurity operations.

---

## 🔹 Features

- **Live Alerts Feed** – dynamically updates with simulated security events every few seconds.  
- **Severity Filters** – filter alerts by **High**, **Medium**, or **Low** severity.  
- **Summary Cards** – visual overview of alert counts by severity.  
- **MITRE ATT&CK Tags** – alerts mapped to MITRE techniques.  
- **Incident Reports** – click an alert to view detailed incident information.  
- **Routing & Navigation** – seamless transitions between dashboard and incident pages.  

---

## 🔹 Technologies Used

- Angular 21+  
- TypeScript  
- RxJS (BehaviorSubject & Observables)  
- Angular Routing  
- HTML & CSS  

---

## 🔹 Installation & Usage

1. **Clone the repository:**

```bash
git clone https://github.com/your-username/soc-alert-dashboard.git
cd soc-alert-dashboard
````

2. **Install dependencies:**

```bash
npm install
```

3. **Run the application:**

```bash
ng serve
```

4. **Open in browser:**

```
http://localhost:4200
```

You should see the **SOC dashboard** with live alerts, filters, and incident report navigation.

---

## 🔹 Project Structure

```
src/app/
├── dashboard/       # Main dashboard components (alert table, cards, filters)
├── incidents/       # Incident detail components
├── models/          # TypeScript interfaces for alerts and incidents
├── services/        # Services for alerts and incidents
├── auth/            # Login/authentication module (optional)
├── app-routing.module.ts
├── app.component.ts
```

---

## 🔹 Screenshot (Optional)

![SOC Dashboard Screenshot](path-to-your-screenshot.png)

---

## 🔹 Why This Project?

This project simulates a **professional SOC environment**, giving practical experience in:

* Alert monitoring & filtering
* Incident tracking
* Frontend data handling & dynamic updates
* Understanding cybersecurity operations

Perfect for **portfolio or demonstration of Angular skills in a security context**.

---

## 🔹 License

This project is open-source under the **MIT License**.

```
