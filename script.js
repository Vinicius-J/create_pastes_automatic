const fs = require("fs/promises");
const path = require("path");

const MONTHS = [
  "JANEIRO",
  "FEVEREIRO",
  "MARÇO",
  "ABRIL",
  "MAIO",
  "JUNHO",
  "JULHO",
  "AGOSTO",
  "SETEMBRO",
  "OUTUBRO",
  "NOVEMBRO",
  "DEZEMBRO",
];

function getTotalDays(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getMonthName(month) {
  return MONTHS[month];
}

async function createPastes(
  year = new Date().getFullYear(),
  directory = __dirname,
) {
  if (!Number.isInteger(year) || year < 100 || year > 9999) {
    throw new Error("Ano inválido");
  }

  for (let month = 0; month < MONTHS.length; month++) {
    const monthName =
      String(month + 1).padStart(2, "0") + " - " + getMonthName(month);
    const monthPath = path.join(directory, monthName);

    await fs.mkdir(monthPath, { recursive: true });

    const totalDays = getTotalDays(year, month);

    for (let day = 1; day <= totalDays; day++) {
      const numberDay = String(day).padStart(2, "0");

      const dayPath = path.join(monthPath, numberDay);

      await fs.mkdir(dayPath, { recursive: true });
    }
  }
}

async function main() {
  try {
    await createPastes();
    console.log("Pastas criadas com sucesso!");
  } catch (err) {
    console.error("Erro durante a criação de pastas:", err);
  }
}
// main();

async function deletePastes(directory = __dirname) {
  for (let month = 0; month < MONTHS.length; month++) {
    const monthName =
      String(month + 1).padStart(2, "0") + " - " + getMonthName(month);

    const monthPath = path.join(directory, monthName);
    await fs.rm(monthPath, { recursive: true, force: true });
  }
}
// deletePastes();
