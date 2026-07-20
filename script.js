/* ============================================================
   Portfolio script
   - menu click switches sections (no page reload)
   - CV button toggles CV image preview
   ============================================================ */

// grab all menu links and all sections
const links    = document.querySelectorAll('.menu a');
const sections = document.querySelectorAll('.section');

// switch to a given section id
function showSection(id){
  // hide every section
  sections.forEach(s => s.classList.remove('active-section'));
  // show the chosen one
  const target = document.getElementById(id);
  if(target) target.classList.add('active-section');

  // update active state in menu
  links.forEach(l => l.classList.toggle('active', l.dataset.section === id));

  // gently scroll to the top of the content
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// wire up each menu link
links.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();                       // don't follow href
    const id = link.dataset.section;          // read which section to show
    showSection(id);
  });
});

// CV button: toggle preview area
const cvBtn     = document.getElementById('cvBtn');
const cvPreview = document.getElementById('cvPreview');

cvBtn.addEventListener('click', () => {
  cvPreview.classList.toggle('hidden');
  // when opened, scroll down a little so the user sees it
  if(!cvPreview.classList.contains('hidden')){
    setTimeout(() => {
      cvPreview.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  }
});
