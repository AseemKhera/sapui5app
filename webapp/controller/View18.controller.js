sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.ak.sapui5app.controller.View18", {
        onInit() {
            this.getOwnerComponent().getRouter().getRoute("RouteView18").attachPatternMatched(this.onPatternMatched, this);
        },

        onPatternMatched: function (oEvent) {
            var empid = oEvent.getParameter("arguments").key;
            //this.byId("oSFEmpDetails").bindElement("/EmployeeSet('" + empid + "')");
            // Instead of binding to simple form do it for whole view
            this.getView().bindElement("/EmployeeSet('" + empid + "')");
        },
        OnGoBack: function () {
            history.go(-1);
        },

        goToView19: function () {

            this.getOwnerComponent().getRouter().navTo("RouteView19")
        }

    });
});