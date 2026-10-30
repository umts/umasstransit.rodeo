import { Controller } from "@hotwired/stimulus";
import DataTable from "datatables.net-bs5";

DataTable.type("num", "className", " ");

export default class extends Controller {
  static targets = ["table"];

  connect() {
    this.dataTable = new DataTable(this.tableTarget, {
      autoWidth: false,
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
