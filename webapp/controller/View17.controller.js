sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Sorter"
], (Controller, Sorter) => {
    "use strict";

    return Controller.extend("com.ak.sapui5app.controller.View17", {
        onInit() {
        },

        onSort: function () {

            // var aFilters = [];
            // var empid = this.byId("oIpEmpid").getValue();
            // var desg = this.byId("oIpDesg").getValue();

            // if (empid !== "") {
            //     aFilters.push(new Filter("Empid", "EQ", empid));
            // }
            // if (desg !== "") {
            //     aFilters.push(new Filter("Desig", "Contains", desg));
            // }
            // this.byId("oTabEmp").getBinding("items").filter(aFilters);


            // Grouping Logic first
            var aSorters = [];
            var groupField = this.byId("oCBGroup").getSelectedKey();
            var groupOrder = this.byId("oRBGGroup").getSelectedIndex();
            var groupOrderSecondParam = (groupOrder == 0) ? false : true;
            if (groupField !== "") {
                aSorters.push(new Sorter(groupField, groupOrderSecondParam));

            }
            this.byId("oTabEmp").getBinding("items").sort(aSorters);


            // Sorting Logic goes here
            // var aSorters = [];
            // var sortField = this.byId("oCBSort").getSelectedKey();
            // var sortOrder = this.byId("oRBGSort").getSelectedIndex();
            // var sortOrderSecondParam = (sortOrder == 0) ? false : true;
            // if (sortField !== "") {
            //     aSorters.push(new Sorter(sortField, sortOrderSecondParam));

            // }
            // this.byId("oTabEmp").getBinding("items").sort(aSorters);
        },

        onPressRow: function (oEvent) {
            var empid = oEvent.getSource().getBindingContext().getObject().Empid;
            // Navigate to next view on click of row
            this.getOwnerComponent().getRouter().navTo("RouteView18", {
                key: empid
            });


            // this.byId("oSFEmpDetails").bindElement("/EmployeeSet('" + empid + "')");
            // console.log("Selected Employee Data");
            // console.log(emprow);
        },
        OnGoBack: function () {
            history.go(-1);
        },

        goToView18: function () {

            this.getOwnerComponent().getRouter().navTo("RouteView18")
        }

    });
});