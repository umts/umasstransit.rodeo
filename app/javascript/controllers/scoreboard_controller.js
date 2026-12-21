import { Controller } from "@hotwired/stimulus";
import DataTable from "datatables.net-bs5";

const maneuverScoreCells = ".maneuver-participant, .onboard-judging";
const totalScoreCells = `${maneuverScoreCells}, .quiz-score, .circle-check-score`;

function scoreTotal(row, selectors) {
  return [...row.querySelectorAll(selectors)].reduce(
    (total, cell) => total + Number(cell.dataset.score),
    0,
  );
}

function updateScoreTotals(row) {
  row.querySelector(".maneuver-score").textContent = scoreTotal(row, maneuverScoreCells);
  row.querySelector(".total-score").textContent = scoreTotal(row, totalScoreCells).toFixed(1);
}

DataTable.type("num", "className", " ");

export default class extends Controller {
  static targets = ["table"];

  connect() {
    this.dataTable = new DataTable(this.tableTarget, {
      autoWidth: false,
      columnDefs: [
        {
          targets: ".participant",
          orderSequence: ["asc", "desc", ""],
        },
        {
          targets: ".maneuver-score",
          data: (_row, type, _set, meta) => {
            if (type === "set") return;

            return scoreTotal(meta.settings.data[meta.row].tr, maneuverScoreCells);
          },
        },
        {
          targets: ".total-score",
          data: (_row, type, _set, meta) => {
            if (type === "set") return;

            return scoreTotal(meta.settings.data[meta.row].tr, totalScoreCells);
          },
        },
        {
          targets: "_all",
          orderSequence: ["desc", "asc", ""],
        },
      ],
      info: false,
      paging: false,
      layout: {
        topStart: null,
        topEnd: null,
        bottomStart: null,
        bottomEnd: null,
      },
      rowCallback: updateScoreTotals,
      searching: false,
    });

    this.recalculate = () => this.dataTable.rows().invalidate().draw();
    this.tableTarget.addEventListener("recalculate", this.recalculate);
  }

  disconnect() {
    this.tableTarget.removeEventListener("recalculate", this.recalculate);
    this.dataTable.destroy();
  }
}
