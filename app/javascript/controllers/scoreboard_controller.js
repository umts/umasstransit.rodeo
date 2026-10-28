import { Controller } from "@hotwired/stimulus";
import DataTable from "datatables.net-bs5";

export default class extends Controller {
  static targets = ["table"];

  connect() {
    this.dataTable = new DataTable(this.tableTarget, {});
  }
}
