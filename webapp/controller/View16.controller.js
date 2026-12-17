sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter"
], (Controller, Filter) => {
    "use strict";

    return Controller.extend("com.ak.sapui5app.controller.View16", {
        onInit() {
        },

        onFilter: function () {
            var aFilters = [];
            var aSorters = [];
            var empid = this.byId("oIpEmpid").getValue();
            var desg = this.byId("oIpDesg").getValue();

            if (empid !== "") {
                aFilters.push(new Filter("Empid", "EQ", empid));
            }
            if (desg !== "") {
                aFilters.push(new Filter("Desig", "Contains", desg));
            }
            this.byId("oTabEmp").getBinding("items").filter(aFilters);
        },
        OnGoBack: function () {
            history.go(-1);
        },

        goToView17: function () {

            this.getOwnerComponent().getRouter().navTo("RouteView17")
        }

    });
});