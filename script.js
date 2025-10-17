// Interactive pop-ups for each skill card
const cards = document.querySelectorAll('.card');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const closeModal = document.getElementById('closeModal');

const topics = {
  materials: {
    title: "Materials Testing — What & How",
    text: "Materials testing verifies the strength and quality of construction materials like concrete, asphalt, and soil. Common methods include Proctor compaction, slump, and compression testing following CSA & OPSS standards."
  },
  surveying: {
    title: "Surveying — What & How",
    text: "Surveying collects field data using GPS and Total Station equipment. The information helps create accurate topographic maps and Digital Terrain Models for design and layout."
  },
  cad: {
    title: "AutoCAD & Civil 3D — What & How",
    text: "AutoCAD and Civil 3D are used to draft detailed plans, design alignments, generate profiles, and model grading and drainage networks to industry standards."
  },
  project: {
    title: "Project Coordination — What & How",
    text: "Involves documentation, scheduling, cost estimation, RFIs, and communication between design and construction teams to keep projects efficient and safe."
  }
};

cards.forEach(card => {
  card.addEventListener('click', () => {
    const key = card.dataset.topic;
    modalTitle.textContent = topics[key].title;
    modalText.textContent = topics[key].text;
    modal.style.display = 'block';
  });
});

closeModal.onclick = () => (modal.style.display = 'none');
window.onclick = e => {
  if (e.target === modal) modal.style.display = 'none';
};
