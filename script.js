function formatCurrency(amount) {
  return "\u20b9" + Number(amount).toLocaleString("en-IN");
}

function formatNumber(amount) {
  return Number(amount).toLocaleString("en-IN");
}


function showDataOnPage(data) {
  document.getElementById("totalUnits").textContent = formatNumber(data.total_sims_sold);
  document.getElementById("totalRevenue").textContent = formatCurrency(data.total_revenue);
  document.getElementById("avgOrderValue").textContent = formatCurrency(data.avg_order_value);
  document.getElementById("topProduct").textContent = data.top_product || "No sales this day";

  document.getElementById("activationRate").textContent = data.activation_rate_percent + "%";

  var activationBox = document.getElementById("activationStatus");
  activationBox.classList.remove("positive", "negative");
  if (data.activation_rate_percent >= 70) {
    activationBox.textContent = "Healthy activation";
    activationBox.classList.add("positive");
  } else {
    activationBox.textContent = "Needs attention";
    activationBox.classList.add("negative");
  }


  var insightSentence;
  if (data.total_sims_sold === 0) {
    insightSentence = "No SIMs were sold on " + data.report_date + ".";
  } else {
    insightSentence = formatNumber(data.total_sims_sold) + " SIMs sold on " + data.report_date +
      ", generating " + formatCurrency(data.total_revenue) + " in revenue. Best-selling plan: " +
      data.top_product + ".";
  }
  document.getElementById("insightText").textContent = insightSentence;


  document.getElementById("statusText").textContent = "Live";
  document.getElementById("statusPill").classList.remove("is-error");
}


function showError(error) {
  document.getElementById("insightText").textContent = "Could not load data. Please check your internet connection.";
  document.getElementById("statusText").textContent = "Offline";
  document.getElementById("statusPill").classList.add("is-error");
  console.log("Error:", error);
}

function loadDashboardForDate(reportDate) {
  document.getElementById("statusText").textContent = "Loading\u2026";
  fetchDashboardKpis(reportDate)
    .then(function (data) {
      showDataOnPage(data);
    })
    .catch(function (error) {
      showError(error);
    });
}


function startDashboard() {
  var dateInput = document.getElementById("reportDate");

  dateInput.addEventListener("change", function () {
    loadDashboardForDate(dateInput.value);
  });

 
  loadDashboardForDate(dateInput.value);
}

document.addEventListener("DOMContentLoaded", startDashboard);
