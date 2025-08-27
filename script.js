const blessings = {
  male: {
    work: [
      "Hey [name], may Ganesh bless you with meetings that get cancelled and coffee that never runs out!",
      "Ganesh says: [name], may your manager forget deadlines like you forget your login password!",
      "May your Excel sheets auto-fill and your boss never say ‘Let’s connect at 6 PM’!",
      "Dear [name], may your swipe-in always be on time—even if you actually came late!",
      "Ganesh bless you with AC that works, chairs that don’t squeak, and colleagues who don’t gossip like serial villains!"
    ],
    daily: [
      "Hey [name], may Ganesh bless you with power that never cuts and a fan that doesn’t sound like a helicopter!",
      "Ganesh says: [name], may your bike always have petrol and your wallet always have at least ₹100!",
      "May your morning coffee be strong, your newspaper dry, and your neighbor not play loud gaana at 6 AM!",
      "Dear [name], may your mom not ask ‘Did you eat?’ five times before 10 AM!",
      "Ganesh bless you with traffic-free roads and autos that don’t say ‘Meter illa, sir’!"
    ]
  },
  female: {
    work: [
      "Hey [name], may Ganesh bless you with perfect attendance and zero ‘Can you jump on a quick call?’ moments!",
      "Ganesh says: [name], may your chai be hot, your inbox be empty, and your manager be on leave!",
      "May your team meetings be shorter than your makeup routine!",
      "Dear [name], may your office snacks be unlimited and your workload lighter than your handbag!",
      "Ganesh bless you with colleagues who don’t ask ‘When are you getting married?’ during every coffee break!"
    ],
    daily: [
      "Hey [name], may Ganesh bless you with dosa that flips perfectly and sambhar that doesn’t spill!",
      "Ganesh says: [name], may your MIL praise your cooking at least once this year!",
      "May your saree pleats stay perfect and your kolam not get smudged by the neighbor’s kid!",
      "Dear [name], may your gas cylinder last longer than your patience during power cuts!",
      "Ganesh bless you with relatives who don’t ask ‘Why are you still working?’ at every family function!"
    ]
  }
};

document.getElementById("generateBtn").addEventListener("click", () => {
  const name = document.getElementById("name").value.trim();
  const gender = document.getElementById("gender").value;
  const lifeType = document.getElementById("lifeType").value;
  const output = document.getElementById("blessingOutput");

  if (!name || !gender || !lifeType) {
    output.innerText = "Please fill in all fields to receive your blessing!";
    return;
  }

  const selectedBlessings = blessings[gender][lifeType];
  const blessing = selectedBlessings[Math.floor(Math.random() * selectedBlessings.length)];
  const personalized = blessing.replace("[name]", name);

  output.innerText = personalized;
});