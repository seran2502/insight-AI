/* INSIGHT AI — demo analytics dashboard. All business data is fictional. */
(function () {
  "use strict";

  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));
  const pageContent = $("#pageContent");
  const modal = $("#globalModal");
  const modalBody = $("#modalBody");
  const state = {
    route: "dashboard",
    dateRange: localStorage.getItem("insight-date-range") || "Last 30 days",
    theme: localStorage.getItem("insight-theme") || "light",
    customersQuery: "",
    customerStatus: "All customers",
    transactionStatus: "All statuses",
    transactionQuery: "",
    settingsTab: "General",
    notificationsRead: false
  };

  const customers = [
    {name:"Olivia Rhye",email:"olivia@acme.co",company:"Acme Inc.",joined:"Nov 28, 2026",spent:12450,status:"Active",initials:"OR",color:"blue"},
    {name:"Phoenix Baker",email:"phoenix@linear.co",company:"Linear Labs",joined:"Nov 26, 2026",spent:8920,status:"Active",initials:"PB",color:"purple"},
    {name:"Lana Steiner",email:"lana@layers.io",company:"Layers",joined:"Nov 24, 2026",spent:6450,status:"Active",initials:"LS",color:"pink"},
    {name:"Demi Wilkinson",email:"demi@catalog.com",company:"Catalog",joined:"Nov 21, 2026",spent:3200,status:"Inactive",initials:"DW",color:"orange"},
    {name:"Candice Wu",email:"candice@tech.com",company:"Tech Studio",joined:"Nov 18, 2026",spent:11400,status:"Active",initials:"CW",color:"green"},
    {name:"Natali Craig",email:"natali@circooles.com",company:"Circooles",joined:"Nov 15, 2026",spent:2100,status:"Inactive",initials:"NC",color:"blue"},
    {name:"Drew Cano",email:"drew@hourglass.com",company:"Hourglass",joined:"Nov 12, 2026",spent:7800,status:"Active",initials:"DC",color:"orange"},
    {name:"Orlando Diggs",email:"orlando@quotient.com",company:"Quotient",joined:"Nov 09, 2026",spent:4500,status:"Active",initials:"OD",color:"purple"}
  ];

  const transactions = [
    {id:"INV-2026-0842",customer:"Olivia Rhye",email:"olivia@acme.co",date:"Dec 01, 2026",amount:2450,status:"Completed",method:"Visa •••• 4242"},
    {id:"INV-2026-0841",customer:"Phoenix Baker",email:"phoenix@linear.co",date:"Nov 30, 2026",amount:1890,status:"Pending",method:"Mastercard •••• 8821"},
    {id:"INV-2026-0840",customer:"Lana Steiner",email:"lana@layers.io",date:"Nov 30, 2026",amount:3200,status:"Completed",method:"Visa •••• 1902"},
    {id:"INV-2026-0839",customer:"Demi Wilkinson",email:"demi@catalog.com",date:"Nov 29, 2026",amount:650,status:"Failed",method:"UPI"},
    {id:"INV-2026-0838",customer:"Candice Wu",email:"candice@tech.com",date:"Nov 28, 2026",amount:4100,status:"Completed",method:"Visa •••• 8810"},
    {id:"INV-2026-0837",customer:"Natali Craig",email:"natali@circooles.com",date:"Nov 27, 2026",amount:1250,status:"Pending",method:"UPI"},
    {id:"INV-2026-0836",customer:"Drew Cano",email:"drew@hourglass.com",date:"Nov 26, 2026",amount:2780,status:"Completed",method:"Mastercard •••• 3321"}
  ];

  const activities = [
    {icon:"user-plus",tone:"blue",title:"New customer registered",body:"Olivia Rhye joined your workspace.",time:"12 minutes ago"},
    {icon:"credit-card",tone:"green",title:"Payment received",body:"Payment of $2,450 was completed.",time:"48 minutes ago"},
    {icon:"file-check",tone:"purple",title:"Monthly report generated",body:"Your November performance report is ready.",time:"2 hours ago"},
    {icon:"trending-up",tone:"orange",title:"Revenue milestone reached",body:"Monthly revenue crossed $80,000.",time:"Yesterday"}
  ];

  const icon = (name, cls) => '<i data-lucide="' + name + '"' + (cls ? ' class="' + cls + '"' : '') + '></i>';
  const money = value => "$" + Number(value).toLocaleString("en-US");
  const statusClass = status => status.toLowerCase();
  const avatar = (initials, color) => '<span class="avatar avatar-' + (color || "blue") + '">' + initials + '</span>';
  const customerCell = c => '<div class="customer-cell">' + avatar(c.initials,c.color) + '<div><strong>' + c.name + '</strong><small>' + c.email + '</small></div></div>';
  const heading = (title, subtitle, actions) => '<div class="page-heading"><div><span class="eyebrow">OVERVIEW</span><h1>' + title + '</h1><p>' + subtitle + '</p></div><div class="heading-actions">' + (actions || '') + '</div></div>';
  const cardHeading = (title, subtitle, action) => '<div class="card-heading"><div><h2>' + title + '</h2><p>' + subtitle + '</p></div>' + (action || '') + '</div>';

  function toast(message, type) {
    const el = document.createElement("div");
    el.className = "toast" + (type === "error" ? " error" : "");
    el.innerHTML = icon(type === "error" ? "alert-circle" : "check-circle") + "<span></span>";
    $("span", el).textContent = message;
    $("#toastRegion").appendChild(el);
    if (window.lucide) window.lucide.createIcons();
    setTimeout(() => el.remove(), 3200);
  }

  function renderIcons() {
    if (window.lucide) window.lucide.createIcons();
  }

  function kpiCard(label, value, trend, iconName, tone, note, down) {
    return '<article class="card kpi-card"><div class="kpi-top"><span class="kpi-label">' + label + '</span><span class="kpi-icon ' + tone + '">' + icon(iconName) + '</span></div><div class="kpi-value">' + value + '</div><div class="kpi-bottom"><span class="trend ' + (down ? 'down' : '') + '">' + icon(down ? 'trending-down' : 'trending-up') + trend + '</span><span>' + note + '</span></div></article>';
  }

  function activityMarkup(items) {
    return '<div class="activity-list">' + items.map(a => '<div class="activity-item"><span class="activity-icon notice-' + a.tone + '">' + icon(a.icon) + '</span><div class="activity-copy"><strong>' + a.title + '</strong><p>' + a.body + '</p><small>' + a.time + '</small></div></div>').join("") + '</div>';
  }

  function transactionRows(items) {
    return items.map(t => '<tr><td><strong>' + t.id + '</strong></td><td>' + t.customer + '</td><td>' + t.date + '</td><td class="table-amount">' + money(t.amount) + '</td><td><span class="status ' + statusClass(t.status) + '">' + t.status + '</span></td></tr>').join("");
  }

  function dashboardPage() {
    return heading("Good morning, Seran 👋", "Here's what's happening with your business today.", '<button class="button button-quiet" id="dashboardExport">' + icon("download") + ' Export</button><button class="button button-primary" data-toast="Your new report is being prepared.">' + icon("plus") + ' Create report</button>') +
      '<div class="ai-banner"><span class="ai-banner-icon">' + icon("sparkles") + '</span><div class="ai-banner-content"><strong>Your business is growing steadily</strong><p>Revenue increased by 12.8% this month. Customer acquisition is trending upward, with the strongest activity coming from organic search.</p></div><a class="button" href="#insights">Explore AI insights ' + icon("arrow-up-right") + '</a></div>' +
      '<section class="kpi-grid">' +
      kpiCard("Total revenue","$84,254.00","+12.8%","wallet","blue","vs. last month") +
      kpiCard("Total users","24,568","+8.2%","users","green","vs. last month") +
      kpiCard("Conversion rate","3.62%","+0.6%","target","orange","vs. last month") +
      kpiCard("Active subscriptions","1,842","+4.3%","repeat","purple","vs. last month") +
      '</section>' +
      '<section class="chart-grid"><article class="card chart-card">' + cardHeading("Revenue overview","Track your revenue performance over time.",'<select class="select-control" id="revenueMetric"><option>Revenue</option><option>Orders</option></select>') + '<div class="chart-summary">$84,254 <small>↗ 12.8% vs last month</small></div><div class="chart-wrap"><canvas id="revenueChart" role="img" aria-label="Revenue trend line chart"></canvas></div></article>' +
      '<article class="card chart-card">' + cardHeading("Traffic sources","Where your visitors come from.") + '<div class="donut-wrap"><canvas id="trafficChart" role="img" aria-label="Traffic sources doughnut chart"></canvas><div class="donut-center"><strong>24.5K</strong><small>Total visitors</small></div></div><div class="legend-list"><div class="legend-item"><span class="legend-dot" style="background:#1677e8"></span>Direct <strong>42%</strong></div><div class="legend-item"><span class="legend-dot" style="background:#70a9f5"></span>Organic <strong>28%</strong></div><div class="legend-item"><span class="legend-dot" style="background:#a88be8"></span>Social <strong>18%</strong></div><div class="legend-item"><span class="legend-dot" style="background:#d7d9e0"></span>Referral <strong>12%</strong></div></div></article></section>' +
      '<section class="chart-grid"><article class="card chart-card">' + cardHeading("User growth","New users acquired over the last 7 months.") + '<div class="chart-wrap"><canvas id="growthChart" role="img" aria-label="User growth bar chart"></canvas></div></article><article class="card chart-card">' + cardHeading("Conversion funnel","Your customer journey at a glance.") + '<div class="funnel-list"><div class="funnel-row"><div><span>Visitors</span><strong>24,568</strong></div><div class="funnel-track"><span style="width:100%"></span></div></div><div class="funnel-row"><div><span>Sign ups</span><strong>8,420</strong></div><div class="funnel-track"><span style="width:68%;background:#64a4f2"></span></div></div><div class="funnel-row"><div><span>Trials</span><strong>4,260</strong></div><div class="funnel-track"><span style="width:43%;background:#9a8ae8"></span></div></div><div class="funnel-row"><div><span>Customers</span><strong>1,842</strong></div><div class="funnel-track"><span style="width:25%;background:#4cb58a"></span></div></div></div><div class="funnel-foot"><span>Overall conversion</span><strong>7.49%</strong></div></article></section>' +
      '<section class="bottom-grid"><article class="card table-card">' + cardHeading("Recent transactions","A quick look at your latest payments.",'<a class="view-all" href="#transactions">View all</a>') + '<div class="table-scroll"><table class="data-table"><thead><tr><th>Transaction</th><th>Customer</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead><tbody>' + transactionRows(transactions.slice(0,5)) + '</tbody></table></div></article><article class="card activity-card">' + cardHeading("Recent activity","Latest updates from your workspace.") + activityMarkup(activities.slice(0,3)) + '</article></section>';
  }

  function analyticsPage() {
    return heading("Analytics","Explore trends, audience behaviour and performance metrics.",'<button class="button" id="analyticsExport">' + icon("download") + ' Export data</button>') +
      '<section class="kpi-grid">' + kpiCard("Sessions","38,492","+14.2%","mouse-pointer","blue","vs. previous period") + kpiCard("Page views","92,841","+9.6%","panels-top-left","green","vs. previous period") + kpiCard("Bounce rate","28.4%","-3.1%","activity","orange","vs. previous period") + kpiCard("Avg. session","2m 48s","+0.8%","clock","purple","vs. previous period") + '</section>' +
      '<section class="chart-grid"><article class="card chart-card">' + cardHeading("Performance over time","Daily sessions and page views.") + '<div class="chart-wrap"><canvas id="analyticsLine"></canvas></div></article><article class="card chart-card">' + cardHeading("Device breakdown","Sessions by device type.") + '<div class="donut-wrap"><canvas id="deviceChart"></canvas></div><div class="legend-list"><div class="legend-item"><span class="legend-dot" style="background:#1677e8"></span>Desktop <strong>54%</strong></div><div class="legend-item"><span class="legend-dot" style="background:#8c9cf2"></span>Mobile <strong>38%</strong></div><div class="legend-item"><span class="legend-dot" style="background:#c9cbd4"></span>Tablet <strong>8%</strong></div></div></article></section>' +
      '<section class="card table-card">' + cardHeading("Top performing pages","Most visited pages in your workspace.") + '<div class="table-scroll"><table class="data-table"><thead><tr><th>Page</th><th>Views</th><th>Unique visitors</th><th>Bounce rate</th><th>Avg. time</th></tr></thead><tbody><tr><td>/dashboard</td><td>18,420</td><td>12,840</td><td>21.4%</td><td>3m 12s</td></tr><tr><td>/pricing</td><td>12,280</td><td>9,420</td><td>32.8%</td><td>2m 04s</td></tr><tr><td>/features</td><td>9,840</td><td>7,610</td><td>28.2%</td><td>2m 48s</td></tr><tr><td>/blog</td><td>6,240</td><td>4,820</td><td>35.1%</td><td>1m 52s</td></tr></tbody></table></div></section>';
  }

  function insightsPage() {
    const insights = [
      ["Revenue opportunity","Revenue","Your average order value increased 8.4% over the last 30 days. Customers on the annual plan contribute the highest lifetime value. Consider highlighting annual savings during checkout.","Potential +$8,400","sparkles","blue"],
      ["Customer retention","Customers","Customers acquired through organic search show a 22% higher 60-day retention rate. Strengthen your educational content to attract more high-intent visitors.","Retention +22%","users","green"],
      ["Traffic performance","Traffic","Direct traffic accounts for 42% of visits, while referral traffic is only 12%. Partner campaigns may help diversify acquisition channels.","Opportunity","chart-no-axes-combined","purple"],
      ["Conversion optimisation","Conversion","A large share of visitors leave before starting a trial. A clearer primary call to action and shorter sign-up flow may reduce friction.","Test recommended","target","orange"]
    ];
    return heading("AI Insights","Actionable observations generated from your demo analytics.",'<button class="button button-primary" id="refreshInsights">' + icon("refresh-cw") + ' Refresh insights</button>') +
      '<div class="ai-banner"><span class="ai-banner-icon">' + icon("brain-circuit") + '</span><div class="ai-banner-content"><strong>Your AI business brief is ready</strong><p>4 opportunities identified from your sample data. These are illustrative recommendations, not outputs from a connected AI model.</p></div></div>' +
      '<div class="section-heading"><div><h2>Recommended actions</h2><p>Prioritised ideas to help improve performance.</p></div><span class="status completed">4 opportunities</span></div>' +
      '<div class="content-grid">' + insights.map((x,i) => '<article class="card insight-card"><div class="insight-card-top"><span class="insight-type"><span class="notice-icon notice-' + x[5] + '">' + icon(x[4]) + '</span>' + x[1] + '</span><span class="eyebrow">INSIGHT 0' + (i+1) + '</span></div><h3>' + x[0] + '</h3><p>' + x[2] + '</p><div class="insight-meta"><span>Based on demo data · Just now</span><span class="insight-impact">' + x[3] + '</span></div></article>').join("") + '</div>';
  }

  function customersPage() {
    const filtered = customers.filter(c => (state.customersQuery === "" || (c.name + c.email + c.company).toLowerCase().includes(state.customersQuery.toLowerCase())) && (state.customerStatus === "All customers" || c.status === state.customerStatus));
    return heading("Customers","Manage your audience and understand customer relationships.",'<button class="button" id="customerExport">' + icon("download") + ' Export CSV</button><button class="button button-primary" data-toast="Customer creation is a demo-only action.">' + icon("user-plus") + ' Add customer</button>') +
      '<section class="kpi-grid">' + kpiCard("Total customers","2,486","+8.2%","users","blue","vs. last month") + kpiCard("Active customers","2,104","+6.4%","user-check","green","vs. last month") + kpiCard("New this month","184","+12.1%","user-plus","purple","vs. last month") + kpiCard("Churn rate","2.4%","-0.4%","user-minus","orange","vs. last month") + '</section>' +
      '<div class="toolbar"><div class="toolbar-left"><label class="input-search">' + icon("search") + '<input id="customerSearch" type="search" placeholder="Search customers..." value="' + state.customersQuery.replace(/"/g,"&quot;") + '"></label><select class="select-control" id="customerStatus"><option>All customers</option><option>Active</option><option>Inactive</option></select></div><div class="toolbar-right"><span class="field-help">' + filtered.length + ' customers found</span></div></div>' +
      '<section class="card table-full-card"><div class="table-scroll"><table class="data-table"><thead><tr><th>Customer</th><th>Company</th><th>Joined date</th><th>Total spent</th><th>Status</th><th>Action</th></tr></thead><tbody id="customerRows">' + customerRows(filtered) + '</tbody></table></div><div class="pagination"><span>Showing ' + filtered.length + ' of 2,486 demo customers</span><div class="pagination-actions"><button class="page-number active">1</button><button class="page-number" data-toast="Demo pagination: only sample records are loaded.">2</button><button class="page-number" data-toast="Demo pagination: only sample records are loaded.">3</button></div></div></section>';
  }

  function customerRows(items) {
    if (!items.length) return '<tr><td colspan="6"><div class="empty-state">' + icon("users") + '<h3>No customers found</h3><p>Try another search or change the status filter.</p></div></td></tr>';
    return items.map(c => '<tr><td>' + customerCell(c) + '</td><td>' + c.company + '</td><td>' + c.joined + '</td><td class="table-amount">' + money(c.spent) + '</td><td><span class="status ' + (c.status === "Active" ? "completed" : "pending") + '">' + c.status + '</span></td><td><button class="icon-button customer-view" data-customer="' + c.email + '" aria-label="View ' + c.name + '">' + icon("arrow-up-right") + '</button></td></tr>').join("");
  }

  function transactionsPage() {
    const filtered = transactions.filter(t => (state.transactionQuery === "" || (t.id + t.customer + t.email).toLowerCase().includes(state.transactionQuery.toLowerCase())) && (state.transactionStatus === "All statuses" || t.status === state.transactionStatus));
    return heading("Transactions","Review payment activity and monitor transaction statuses.",'<button class="button" id="transactionExport">' + icon("download") + ' Export CSV</button>') +
      '<section class="kpi-grid">' + kpiCard("Total volume","$48,920","+10.4%","wallet","blue","this month") + kpiCard("Successful","$42,180","+12.6%","check-circle","green","this month") + kpiCard("Pending","$4,240","2.1%","clock","orange","of total volume") + kpiCard("Failed","$2,500","1.4%","alert-circle","purple","of total volume",true) + '</section>' +
      '<div class="toolbar"><div class="toolbar-left"><label class="input-search">' + icon("search") + '<input id="transactionSearch" type="search" placeholder="Search transactions..." value="' + state.transactionQuery.replace(/"/g,"&quot;") + '"></label><select class="select-control" id="transactionStatus"><option>All statuses</option><option>Completed</option><option>Pending</option><option>Failed</option></select></div><div class="toolbar-right"><button class="filter-chip" id="transactionDate">' + icon("calendar") + ' Date range</button></div></div>' +
      '<section class="card table-full-card"><div class="table-scroll"><table class="data-table"><thead><tr><th>Transaction ID</th><th>Customer</th><th>Date</th><th>Payment method</th><th>Amount</th><th>Status</th></tr></thead><tbody id="transactionRows">' + transactionRowsFull(filtered) + '</tbody></table></div><div class="pagination"><span>Showing ' + filtered.length + ' of 1,284 demo transactions</span><div class="pagination-actions"><button class="page-number active">1</button><button class="page-number" data-toast="Demo pagination: only sample records are loaded.">2</button><button class="page-number" data-toast="Demo pagination: only sample records are loaded.">3</button></div></div></section>';
  }

  function transactionRowsFull(items) {
    if (!items.length) return '<tr><td colspan="6"><div class="empty-state">' + icon("receipt") + '<h3>No transactions found</h3><p>Try changing your search or status filter.</p></div></td></tr>';
    return items.map(t => '<tr><td><strong>' + t.id + '</strong></td><td>' + t.customer + '<small style="display:block;color:#999;margin-top:3px">' + t.email + '</small></td><td>' + t.date + '</td><td>' + t.method + '</td><td class="table-amount">' + money(t.amount) + '</td><td><span class="status ' + statusClass(t.status) + '">' + t.status + '</span></td></tr>').join("");
  }

  function reportsPage() {
    const reports = [
      ["Revenue overview","A breakdown of recurring revenue, growth and monthly performance.","Nov 30, 2026","file-chart-line"],
      ["Customer acquisition","Acquisition channels, new sign-ups and customer segments.","Nov 29, 2026","users"],
      ["Transaction summary","Completed, pending and failed transaction overview.","Nov 28, 2026","receipt-text"],
      ["Product engagement","Feature usage, active sessions and user engagement.","Nov 26, 2026","activity"],
      ["Traffic sources","Channel attribution and visitor source performance.","Nov 24, 2026","chart-pie"],
      ["Subscription health","Plan distribution, renewals and churn indicators.","Nov 22, 2026","repeat"]
    ];
    return heading("Reports","Create, download and share business performance reports.",'<button class="button button-primary" id="exportAllReports">' + icon("download") + ' Export overview</button>') +
      '<div class="ai-banner"><span class="ai-banner-icon">' + icon("file-check-2") + '</span><div class="ai-banner-content"><strong>Your monthly report is ready</strong><p>November 2026 performance summary · Demo dataset · Updated Dec 1, 2026</p></div><button class="button" id="monthlyReportDownload">Download CSV ' + icon("download") + '</button></div>' +
      '<div class="section-heading"><div><h2>Report library</h2><p>Choose a report to export its sample data.</p></div><span class="field-help">6 available reports</span></div>' +
      '<div class="report-grid">' + reports.map((r,i) => '<article class="card report-card"><span class="report-card-icon">' + icon(r[3]) + '</span><h3>' + r[0] + '</h3><p>' + r[1] + '</p><div class="report-card-foot"><small>Updated ' + r[2] + '</small><button class="view-all report-download" data-report="' + i + '">Export ' + icon("download") + '</button></div></article>').join("") + '</div>';
  }

  function notificationsPage() {
    const list = [
      ["Revenue is up 12.8%","Your revenue outperformed last month. Keep an eye on the annual subscription segment.","12 minutes ago","trending-up","blue"],
      ["New customer segment","18 new customers joined this week from organic search.","2 hours ago","user-plus","purple"],
      ["Monthly report generated","Your November 2026 report is ready to download.","Yesterday","file-check","green"],
      ["Payment needs attention","A demo transaction INV-2026-0839 has a failed status.","Yesterday","alert-circle","orange"],
      ["Workspace tip","Invite teammates to collaborate on your analytics.","2 days ago","users","blue"]
    ];
    return heading("Notifications","Stay up to date with what's happening in your workspace.",'<button class="button" id="markPageRead">' + icon("check-check") + ' Mark all as read</button>') +
      '<section class="card table-card"><div class="card-heading"><div><h2>All notifications</h2><p>Your latest workspace updates.</p></div><span class="status completed">Live demo</span></div>' +
      list.map(n => '<div class="notification-page-item"><span class="notice-icon notice-' + n[4] + '">' + icon(n[3]) + '</span><div style="flex:1"><strong>' + n[0] + '</strong><p>' + n[1] + '</p><small>' + n[2] + '</small></div><span class="notification-dot"></span></div>').join("") + '</section>';
  }

  function teamPage() {
    const team = [
      ["Seran Kumar","seran@example.com","Owner","SK","blue"],
      ["Ava Patel","ava@example.com","Admin","AP","purple"],
      ["Noah Williams","noah@example.com","Editor","NW","green"],
      ["Mia Chen","mia@example.com","Viewer","MC","orange"]
    ];
    return heading("Team","Manage your workspace members and permissions.",'<button class="button button-primary" data-toast="Invite links are disabled in this demo.">' + icon("user-plus") + ' Invite member</button>') +
      '<section class="kpi-grid">' + kpiCard("Team members","4","0%","users","blue","workspace members") + kpiCard("Admins","2","0%","shield-check","green","with admin access") + kpiCard("Pending invites","0","0%","mail","orange","awaiting response") + kpiCard("Available seats","6","0%","user-round-plus","purple","on demo plan") + '</section>' +
      '<section class="card table-card">' + cardHeading("Workspace members","People with access to your workspace.",'<span class="field-help">4 members</span>') + '<div class="table-scroll"><table class="data-table"><thead><tr><th>Member</th><th>Role</th><th>Status</th><th>Last active</th><th>Actions</th></tr></thead><tbody>' + team.map((m,i) => '<tr><td><div class="team-member">' + avatar(m[3],m[4]) + '<div><strong>' + m[0] + '</strong><small>' + m[1] + '</small></div></div></td><td>' + m[2] + '</td><td><span class="status completed">Active</span></td><td>' + (i===0?"Now":i===1?"2 hours ago":"Yesterday") + '</td><td><button class="icon-button" data-toast="Team management is preview-only.">' + icon("ellipsis") + '</button></td></tr>').join("") + '</tbody></table></div></section>';
  }

  function settingsPage() {
    const tabs = ["General","Appearance","Notifications","Security"];
    let body = "";
    if (state.settingsTab === "General") {
      body = '<h2>General preferences</h2><p>Manage your workspace details and regional preferences.</p><div class="form-grid"><div class="form-field"><label for="workspaceName">Workspace name</label><input id="workspaceName" value="Studio workspace"></div><div class="form-field"><label for="timezone">Timezone</label><select id="timezone"><option>Asia/Kolkata (IST)</option><option>UTC</option><option>America/New_York</option></select></div><div class="form-field"><label for="language">Language</label><select id="language"><option>English (US)</option><option>English (UK)</option></select></div><div class="form-field"><label for="currency">Currency</label><select id="currency"><option>USD — US Dollar</option><option>INR — Indian Rupee</option><option>EUR — Euro</option></select></div></div><div style="display:flex;justify-content:flex-end;margin-top:20px"><button class="button button-primary" id="saveGeneral">Save changes</button></div>';
    } else if (state.settingsTab === "Appearance") {
      body = '<h2>Appearance</h2><p>Customise how INSIGHT AI looks on your device.</p><div class="setting-row"><div><strong>Dark mode</strong><small>Use a darker colour scheme across your workspace.</small></div><button class="toggle" id="themeToggleSetting" role="switch" aria-checked="' + (state.theme==="dark") + '" aria-label="Toggle dark mode"></button></div><div class="setting-row"><div><strong>Compact data tables</strong><small>Reduce row spacing in data tables.</small></div><button class="toggle" data-setting-toggle role="switch" aria-checked="false" aria-label="Toggle compact tables"></button></div>';
    } else if (state.settingsTab === "Notifications") {
      body = '<h2>Notification preferences</h2><p>Choose which updates you want to see.</p>' + [["Product updates","New features and product announcements."],["Revenue alerts","Important changes in revenue and payments."],["Customer activity","New customers and account activity."],["Weekly summary","A weekly overview of workspace performance."]].map((x,i) => '<div class="setting-row"><div><strong>' + x[0] + '</strong><small>' + x[1] + '</small></div><button class="toggle" data-setting-toggle role="switch" aria-checked="' + (i!==2) + '" aria-label="Toggle ' + x[0] + '"></button></div>').join("");
    } else {
      body = '<h2>Security preferences</h2><p>Demo security controls. No real authentication or credentials are stored.</p><div class="setting-row"><div><strong>Two-factor authentication</strong><small>Preview of an additional sign-in protection setting.</small></div><button class="toggle" data-setting-toggle role="switch" aria-checked="false" aria-label="Toggle two-factor authentication"></button></div><div class="setting-row"><div><strong>Active sessions</strong><small>1 demo browser session currently active.</small></div><span class="status completed">Current session</span></div><div class="setting-row"><div><strong>Password</strong><small>Password changes are not available in this demo.</small></div><button class="button" data-toast="Demo mode does not manage passwords.">Manage</button></div>';
    }
    return heading("Settings","Manage your workspace preferences and account settings.") +
      '<div class="settings-layout"><nav class="card settings-tabs" aria-label="Settings sections">' + tabs.map(t => '<a href="#settings" class="settings-tab ' + (state.settingsTab===t?'active':'') + '" data-settings-tab="' + t + '">' + icon(t==="General"?"sliders-horizontal":t==="Appearance"?"sun-moon":t==="Notifications"?"bell":"shield-check") + t + '</a>').join("") + '</nav><section class="card settings-panel">' + body + '</section></div>';
  }

  function authPage(register) {
    return '<div class="auth-screen"><section class="auth-card"><a class="auth-brand" href="#dashboard"><span class="brand-mark">' + icon("audio-waveform") + '</span> INSIGHT<span style="color:var(--accent)">AI</span></a><h1>' + (register?"Create your account":"Welcome back") + '</h1><p>' + (register?"Start exploring your business analytics workspace.":"Sign in to continue to your analytics workspace.") + '</p><form class="auth-form" id="authForm" novalidate>' + (register?'<div class="form-field" id="nameField"><label for="authName">Full name</label><input id="authName" name="name" placeholder="Your name" required><span class="form-error">Please enter your name.</span></div>':'') + '<div class="form-field" id="emailField"><label for="authEmail">Email address</label><input id="authEmail" name="email" type="email" placeholder="you@example.com" required><span class="form-error">Enter a valid email address.</span></div><div class="form-field" id="passwordField"><label for="authPassword">Password</label><input id="authPassword" name="password" type="password" placeholder="At least 6 characters" required minlength="6"><span class="form-error">Password must contain at least 6 characters.</span></div><button class="button button-primary" type="submit">' + (register?"Create demo account":"Sign in to workspace") + ' ' + icon("arrow-right") + '</button></form><div class="auth-switch">' + (register?'Already have an account? <a href="#login">Sign in</a>':'New to INSIGHT AI? <a href="#register">Create an account</a>') + '</div><div class="demo-note"><strong>Demo access:</strong> Use any valid email and a password with at least 6 characters. This is a front-end demo only; no secure authentication is provided and no password is saved.</div></section></div>';
  }

  const pageMap = {
    dashboard: dashboardPage,
    analytics: analyticsPage,
    insights: insightsPage,
    customers: customersPage,
    transactions: transactionsPage,
    reports: reportsPage,
    notifications: notificationsPage,
    team: teamPage,
    settings: settingsPage,
    login: () => authPage(false),
    register: () => authPage(true)
  };
  const pageTitles = {dashboard:"Dashboard",analytics:"Analytics",insights:"AI Insights",customers:"Customers",transactions:"Transactions",reports:"Reports",notifications:"Notifications",team:"Team",settings:"Settings",login:"Login",register:"Register"};

  function render() {
    const route = (location.hash || "#dashboard").slice(1).split("?")[0];
    state.route = pageMap[route] ? route : "dashboard";
    pageContent.innerHTML = pageMap[state.route]();
    $("#pageCrumb").textContent = pageTitles[state.route];
    $$(".nav-link").forEach(link => {
      const active = link.dataset.route === state.route;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current","page"); else link.removeAttribute("aria-current");
    });
    $("#sidebar").classList.remove("mobile-open");
    $("#mobileOverlay").classList.remove("show");
    $("#mobileMenuButton").setAttribute("aria-expanded","false");
    $("#notificationMenu").classList.remove("open");
    $("#profileMenu").classList.remove("open");
    bindPageEvents();
    renderIcons();
    if (state.route === "dashboard") renderDashboardCharts();
    if (state.route === "analytics") renderAnalyticsCharts();
    if (state.route === "customers") $("#customerStatus").value = state.customerStatus;
    if (state.route === "transactions") $("#transactionStatus").value = state.transactionStatus;
    if (state.route === "settings") renderSettingsToggle();
    pageContent.focus({preventScroll:true});
  }

  function baseChartOptions() {
    const dark = state.theme === "dark";
    return {responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{backgroundColor:dark?"#282d38":"#20242d",padding:10,titleFont:{family:"Inter",size:10},bodyFont:{family:"Inter",size:10},displayColors:false}},scales:{x:{grid:{display:false},ticks:{color:dark?"#9298a5":"#9a9ba1",font:{family:"Inter",size:9}},border:{display:false}},y:{grid:{color:dark?"#303541":"#f0f0f2",drawBorder:false},ticks:{color:dark?"#9298a5":"#9a9ba1",font:{family:"Inter",size:9},callback:value=>"$"+(value/1000).toFixed(0)+"k"},border:{display:false}}}};
  }
  function makeChart(id, config) {
    const canvas = document.getElementById(id);
    if (!canvas || !window.Chart) return;
    if (canvas._chart) canvas._chart.destroy();
    canvas._chart = new Chart(canvas, config);
  }
  function renderDashboardCharts() {
    const options = baseChartOptions();
    makeChart("revenueChart",{type:"line",data:{labels:["May 1","May 5","May 10","May 15","May 20","May 25","May 30"],datasets:[{data:[32000,39000,36000,51000,47000,68000,84254],borderColor:"#1677e8",backgroundColor:"rgba(22,119,232,.09)",fill:true,tension:.38,pointRadius:0,pointHoverRadius:5,borderWidth:2.5}]},options:options});
    makeChart("growthChart",{type:"bar",data:{labels:["Jun","Jul","Aug","Sep","Oct","Nov","Dec"],datasets:[{data:[920,1120,1040,1380,1510,1740,1980],backgroundColor:["#dbeafe","#c9defb","#b5d2f7","#9dc3f2","#79aef0","#4e96e9","#1677e8"],borderRadius:5,maxBarThickness:25}]},options:{...options,scales:{...options.scales,y:{...options.scales.y,ticks:{...options.scales.y.ticks,callback:v=>v}}}}});
    makeChart("trafficChart",{type:"doughnut",data:{labels:["Direct","Organic","Social","Referral"],datasets:[{data:[42,28,18,12],backgroundColor:["#1677e8","#70a9f5","#a88be8","#d7d9e0"],borderWidth:0,hoverOffset:5}]},options:{responsive:true,maintainAspectRatio:false,cutout:"76%",plugins:{legend:{display:false},tooltip:{backgroundColor:"#20242d",padding:9}}}});
  }
  function renderAnalyticsCharts() {
    const options = baseChartOptions();
    makeChart("analyticsLine",{type:"line",data:{labels:["Nov 1","Nov 5","Nov 10","Nov 15","Nov 20","Nov 25","Nov 30"],datasets:[{label:"Sessions",data:[2100,2800,2600,3400,3100,3900,4600],borderColor:"#1677e8",backgroundColor:"rgba(22,119,232,.08)",fill:true,tension:.35,borderWidth:2,pointRadius:2},{label:"Page views",data:[3200,3900,3700,4800,4400,5500,6400],borderColor:"#9a8ae8",tension:.35,borderWidth:2,pointRadius:2}]},options:options});
    makeChart("deviceChart",{type:"doughnut",data:{labels:["Desktop","Mobile","Tablet"],datasets:[{data:[54,38,8],backgroundColor:["#1677e8","#8c9cf2","#c9cbd4"],borderWidth:0,hoverOffset:5}]},options:{responsive:true,maintainAspectRatio:false,cutout:"72%",plugins:{legend:{display:false}}}});
  }

  function exportCSV(filename, rows) {
    const csv = rows.map(row => row.map(value => '"' + String(value == null ? "" : value).replace(/"/g,'""') + '"').join(",")).join("\r\n");
    const blob = new Blob(["\uFEFF" + csv],{type:"text/csv;charset=utf-8;"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    toast("CSV export downloaded.");
  }
  function exportCustomers() {
    exportCSV("insight-ai-customers.csv",[["Name","Email","Company","Joined","Total spent","Status"],...customers.map(c=>[c.name,c.email,c.company,c.joined,c.spent,c.status])]);
  }
  function exportTransactions() {
    exportCSV("insight-ai-transactions.csv",[["Transaction ID","Customer","Email","Date","Amount","Status","Payment method"],...transactions.map(t=>[t.id,t.customer,t.email,t.date,t.amount,t.status,t.method])]);
  }

  function openDateModal() {
    const ranges = ["Today","Last 7 days","Last 30 days","Last 90 days","This year"];
    $("#modalTitle").textContent = "Choose a date range";
    modalBody.innerHTML = '<div class="date-options">' + ranges.map(r=>'<button class="date-option ' + (state.dateRange===r?'selected':'') + '" data-date-range="' + r + '">' + r + '</button>').join("") + '</div><p class="field-help" style="margin-top:12px">Date range selection updates the dashboard label. Sample chart data remains illustrative.</p>';
    modal.showModal();
  }
  function renderSettingsToggle() {
    const t = $("#themeToggleSetting");
    if (t) t.setAttribute("aria-checked",String(state.theme==="dark"));
  }
  function applyTheme() {
    document.body.classList.toggle("dark-theme",state.theme==="dark");
    localStorage.setItem("insight-theme",state.theme);
    document.querySelector('meta[name="theme-color"]').content = state.theme==="dark" ? "#111318" : "#f5f5f7";
  }
  function setTheme() {
    state.theme = state.theme==="dark" ? "light" : "dark";
    applyTheme();
    if (state.route==="dashboard" || state.route==="analytics") render();
    else if (state.route==="settings") renderSettingsToggle();
    toast(state.theme==="dark"?"Dark theme enabled.":"Light theme enabled.");
  }

  function bindPageEvents() {
    const customerSearch = $("#customerSearch");
    if (customerSearch) customerSearch.addEventListener("input",e=>{
      state.customersQuery=e.target.value;
      const filtered=customers.filter(c=>(c.name+c.email+c.company).toLowerCase().includes(state.customersQuery.toLowerCase())&&(state.customerStatus==="All customers"||c.status===state.customerStatus));
      $("#customerRows").innerHTML=customerRows(filtered);
      renderIcons();
    });
    const customerStatus = $("#customerStatus");
    if (customerStatus) customerStatus.addEventListener("change",e=>{
      state.customerStatus=e.target.value;
      const filtered=customers.filter(c=>(c.name+c.email+c.company).toLowerCase().includes(state.customersQuery.toLowerCase())&&(state.customerStatus==="All customers"||c.status===state.customerStatus));
      $("#customerRows").innerHTML=customerRows(filtered);
      renderIcons();
    });
    const transactionSearch = $("#transactionSearch");
    if (transactionSearch) transactionSearch.addEventListener("input",e=>{
      state.transactionQuery=e.target.value;
      const filtered=transactions.filter(t=>(t.id+t.customer+t.email).toLowerCase().includes(state.transactionQuery.toLowerCase())&&(state.transactionStatus==="All statuses"||t.status===state.transactionStatus));
      $("#transactionRows").innerHTML=transactionRowsFull(filtered);
    });
    const transactionStatus = $("#transactionStatus");
    if (transactionStatus) transactionStatus.addEventListener("change",e=>{
      state.transactionStatus=e.target.value;
      const filtered=transactions.filter(t=>(t.id+t.customer+t.email).toLowerCase().includes(state.transactionQuery.toLowerCase())&&(state.transactionStatus==="All statuses"||t.status===state.transactionStatus));
      $("#transactionRows").innerHTML=transactionRowsFull(filtered);
    });
    const customerExport = $("#customerExport"); if(customerExport) customerExport.addEventListener("click",exportCustomers);
    const transactionExport = $("#transactionExport"); if(transactionExport) transactionExport.addEventListener("click",exportTransactions);
    const dashboardExport = $("#dashboardExport"); if(dashboardExport) dashboardExport.addEventListener("click",()=>exportCSV("insight-ai-dashboard.csv",[["Metric","Value"],["Revenue",84254],["Users",24568],["Conversion rate","3.62%"],["Active subscriptions",1842]]));
    const analyticsExport = $("#analyticsExport"); if(analyticsExport) analyticsExport.addEventListener("click",()=>exportCSV("insight-ai-analytics.csv",[["Month","Sessions","Page views"],["Nov 1",2100,3200],["Nov 5",2800,3900],["Nov 10",2600,3700],["Nov 15",3400,4800],["Nov 20",3100,4400],["Nov 25",3900,5500],["Nov 30",4600,6400]]));
    const exportAll = $("#exportAllReports"); if(exportAll) exportAll.addEventListener("click",()=>exportCSV("insight-ai-report-overview.csv",[["Report","Last updated"],["Revenue overview","Nov 30 2026"],["Customer acquisition","Nov 29 2026"],["Transaction summary","Nov 28 2026"],["Product engagement","Nov 26 2026"],["Traffic sources","Nov 24 2026"],["Subscription health","Nov 22 2026"]]));
    const monthly = $("#monthlyReportDownload"); if(monthly) monthly.addEventListener("click",exportTransactions);
    $$(".report-download").forEach(btn=>btn.addEventListener("click",()=>exportCSV("insight-ai-report-"+btn.dataset.report+".csv",[["Report","Value"],["Demo report","Sample data"],["Generated","Dec 1, 2026"]])));
    const refresh = $("#refreshInsights"); if(refresh) refresh.addEventListener("click",()=>{refresh.disabled=true;refresh.innerHTML=icon("loader-circle")+" Analysing...";renderIcons();setTimeout(()=>{refresh.disabled=false;refresh.innerHTML=icon("refresh-cw")+" Refresh insights";renderIcons();toast("Demo insights refreshed.");},900);});
    const saveGeneral = $("#saveGeneral"); if(saveGeneral) saveGeneral.addEventListener("click",()=>toast("Workspace preferences saved locally for this session."));
    const themeSetting = $("#themeToggleSetting"); if(themeSetting) themeSetting.addEventListener("click",setTheme);
    $$("[data-setting-toggle]").forEach(btn=>btn.addEventListener("click",()=>{const next=btn.getAttribute("aria-checked")!=="true";btn.setAttribute("aria-checked",String(next));toast("Preference updated.");}));
    $$("[data-settings-tab]").forEach(tab=>tab.addEventListener("click",e=>{e.preventDefault();state.settingsTab=tab.dataset.settingsTab;render();}));
    $$(".customer-view").forEach(btn=>btn.addEventListener("click",()=>{const c=customers.find(x=>x.email===btn.dataset.customer);if(c)toast(c.name+" · "+c.company+" · "+c.status);}));
    const authForm=$("#authForm"); if(authForm) authForm.addEventListener("submit",handleAuth);
    const pageRead=$("#markPageRead"); if(pageRead) pageRead.addEventListener("click",()=>{state.notificationsRead=true;toast("All notifications marked as read.");});
    const dateBtn=$("#transactionDate"); if(dateBtn) dateBtn.addEventListener("click",openDateModal);
  }

  function handleAuth(event) {
    event.preventDefault();
    const form=event.currentTarget;
    const email=$("#authEmail");
    const password=$("#authPassword");
    const name=$("#authName");
    let valid=true;
    if(name && !name.value.trim()){ $("#nameField").classList.add("invalid"); valid=false; } else if(name) $("#nameField").classList.remove("invalid");
    if(!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)){ $("#emailField").classList.add("invalid"); valid=false; } else $("#emailField").classList.remove("invalid");
    if(password.value.length<6){ $("#passwordField").classList.add("invalid"); valid=false; } else $("#passwordField").classList.remove("invalid");
    if(!valid){toast("Please check the highlighted fields.","error");return;}
    const submit=$('button[type="submit"]',form);
    submit.disabled=true;submit.textContent="Please wait...";
    setTimeout(()=>{submit.disabled=false;toast("Demo "+(state.route==="register"?"account created":"sign in")+" successful. No credentials were saved.");location.hash="#dashboard";},650);
  }

  $("#mobileMenuButton").addEventListener("click",()=>{$("#sidebar").classList.add("mobile-open");$("#mobileOverlay").classList.add("show");$("#mobileMenuButton").setAttribute("aria-expanded","true");});
  $("#mobileOverlay").addEventListener("click",()=>{$("#sidebar").classList.remove("mobile-open");$("#mobileOverlay").classList.remove("show");$("#mobileMenuButton").setAttribute("aria-expanded","false");$("#mobileMenuButton").focus();});
  $("#notificationButton").addEventListener("click",()=>{const open=$("#notificationMenu").classList.toggle("open");$("#notificationButton").setAttribute("aria-expanded",String(open));$("#profileMenu").classList.remove("open");$("#profileButton").setAttribute("aria-expanded","false");});
  $("#profileButton").addEventListener("click",()=>{const open=$("#profileMenu").classList.toggle("open");$("#profileButton").setAttribute("aria-expanded",String(open));$("#notificationMenu").classList.remove("open");$("#notificationButton").setAttribute("aria-expanded","false");});
  $("#sidebarProfile").addEventListener("click",()=>{location.hash="#settings";});
  $("#signOutButton").addEventListener("click",()=>{ $("#profileMenu").classList.remove("open");location.hash="#login";toast("You have left the demo workspace.");});
  $("#dateFilterButton").addEventListener("click",openDateModal);
  $("#markAllRead").addEventListener("click",()=>{state.notificationsRead=true;$("#notificationMenu").classList.remove("open");toast("Notifications marked as read.");});
  $("#globalSearch").addEventListener("keydown",e=>{if(e.key==="Enter"){const q=e.target.value.toLowerCase();const match=[["customers",["customer","user"]],["transactions",["transaction","payment"]],["analytics",["analytic","chart"]],["insights",["insight","ai"]],["reports",["report"]],["settings",["setting"]]].find(pair=>pair[1].some(term=>q.includes(term)));if(match){location.hash="#"+match[0];e.target.blur();}else toast("No matching page. Try customers, analytics or reports.");}});
  document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#globalSearch").focus();}if(e.key==="Escape"){ $("#notificationMenu").classList.remove("open");$("#profileMenu").classList.remove("open");$("#notificationButton").setAttribute("aria-expanded","false");$("#profileButton").setAttribute("aria-expanded","false");$("#sidebar").classList.remove("mobile-open");$("#mobileOverlay").classList.remove("show");$("#mobileMenuButton").setAttribute("aria-expanded","false");}});
  document.addEventListener("click",e=>{
    const toastButton=e.target.closest("[data-toast]");
    if(toastButton) toast(toastButton.dataset.toast);
    const range=e.target.closest("[data-date-range]");
    if(range){state.dateRange=range.dataset.dateRange;localStorage.setItem("insight-date-range",state.dateRange);$("#dateFilterButton").innerHTML=icon("calendar-days")+'<span>'+state.dateRange+'</span>'+icon("chevron-down","tiny-icon");modal.close();renderIcons();toast("Date range updated.");}
    if(e.target.closest("[data-close-modal]")) modal.close();
    if(!e.target.closest(".dropdown-wrap")){$("#notificationMenu").classList.remove("open");$("#profileMenu").classList.remove("open");$("#notificationButton").setAttribute("aria-expanded","false");$("#profileButton").setAttribute("aria-expanded","false");}
  });
  modal.addEventListener("click",e=>{if(e.target===modal)modal.close();});
  window.addEventListener("hashchange",render);
  applyTheme();
  if(!location.hash) location.hash="#dashboard";
  else render();
  if($("#dateFilterButton")) $("#dateFilterButton").innerHTML=icon("calendar-days")+'<span>'+state.dateRange+'</span>'+icon("chevron-down","tiny-icon");
  renderIcons();
})();