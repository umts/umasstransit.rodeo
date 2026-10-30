import { Controller } from "@hotwired/stimulus";
import DataTable from "datatables.net-bs5";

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
      searching: false,
    });
  }
}
