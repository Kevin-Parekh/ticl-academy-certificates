// ---------- Helpers ----------
const $ = id => document.getElementById(id);
const fmtDate = d => d.toLocaleDateString('en-IN',{year:'numeric',month:'long',day:'numeric'});
const pad = (n,w) => String(n).padStart(w,'0');

function makeCertId(){
  const y = new Date().getFullYear();
  const r = Math.floor(Math.random()*900000)+100000;
  return `TICL-AI-${y}-${r}`;
}

// ---------- Init ----------
const today = new Date();
$('workshopDate').value = today.toISOString().slice(0,10);
$('certId').value = makeCertId();
$('year').textContent = today.getFullYear();

// Scale certificate preview to fit container width
function scalePreview(){
  const stage = document.querySelector('.preview-stage');
  const scaleBox = $('certScale');
  const cert = $('certificate');
  if(!stage || !cert) return;
  const available = stage.clientWidth - 36;
  const scale = Math.min(1, available / 1123);
  cert.style.transform = `scale(${scale})`;
  scaleBox.style.height = (794 * scale) + 'px';
}
window.addEventListener('resize', scalePreview);
setTimeout(scalePreview, 50);

// ---------- Live preview ----------
function updatePreview(){
  const name = $('fullName').value.trim() || 'Your Name Here';
  const ws   = $('workshopTitle').value.trim() || 'AI Practical Tools Workshop';
  const dStr = $('workshopDate').value;
  const date = dStr ? new Date(dStr) : new Date();
  $('certName').textContent = name;
  $('certWorkshop').textContent = ws;
  $('certDate').textContent = fmtDate(date);
  $('certIdDisplay').textContent = $('certId').value;
}
['fullName','workshopTitle','workshopDate','certId'].forEach(id=>{
  $(id).addEventListener('input', updatePreview);
});
updatePreview();

// ---------- Generate ----------
$('generateBtn').addEventListener('click', () => {
  const name = $('fullName').value.trim();
  const status = $('status');
  if(!name){
    status.textContent = 'Please enter your full name to generate the certificate.';
    status.className = 'status err';
    $('fullName').focus();
    return;
  }
  updatePreview();
  $('downloadBtn').disabled = false;
  status.textContent = 'Certificate generated. You can now download the PDF.';
  status.className = 'status ok';
});

// ---------- Download as PDF (A4 landscape) ----------
$('downloadBtn').addEventListener('click', async () => {
  const status = $('status');
  const btn = $('downloadBtn');
  const cert = $('certificate');
  const name = $('fullName').value.trim() || 'Participant';

  // Reset transform for clean capture
  const prevTransform = cert.style.transform;
  cert.style.transform = 'scale(1)';
  btn.disabled = true;
  status.textContent = 'Preparing PDF...';
  status.className = 'status';

  try{
    const canvas = await html2canvas(cert, {
      scale: 2,
      backgroundColor: '#FFFDF7',
      useCORS: true,
      logging: false,
      width: 1123,
      height: 794
    });
    const img = canvas.toDataURL('image/png');
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ orientation:'landscape', unit:'mm', format:'a4' });
    // A4 landscape: 297 x 210 mm
    pdf.addImage(img, 'PNG', 0, 0, 297, 210, undefined, 'FAST');
    const safe = name.replace(/[^a-z0-9]+/gi,'_');
    pdf.save(`TICL_Academy_Certificate_${safe}.pdf`);
    status.textContent = 'Downloaded! Print at A4 landscape.';
    status.className = 'status ok';
  } catch(e){
    console.error(e);
    status.textContent = 'Something went wrong while generating the PDF.';
    status.className = 'status err';
  } finally {
    cert.style.transform = prevTransform;
    scalePreview();
    btn.disabled = false;
  }
});
