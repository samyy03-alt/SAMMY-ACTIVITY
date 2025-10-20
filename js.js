function calculateResults() {
  const rows = document.querySelectorAll("#tabulationTable tr");
  const results = [];
 
  for (let i = 1; i < rows.length; i++) {
    const prod = Number(rows[i].querySelector(".prod").value) || 0;
    const talent = Number(rows[i].querySelector(".talent").value) || 0;
    const gown = Number(rows[i].querySelector(".gown").value) || 0;
    

    
    const total = (prod * 0.2) + (talent * 0.3) + (gown * 0.5);
    rows[i].querySelector(".total").textContent = total.toFixed(2);
    results.push({ index: i, total });
  }    
  results.sort((a, b) => b.total - a.total);
  results.forEach((res, idx) => {
    
    rows[res.index].querySelector(".rank").textContent = idx + 1;
  });
}
