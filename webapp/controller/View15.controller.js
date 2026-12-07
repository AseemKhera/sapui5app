sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.ak.sapui5app.controller.View15", {
        onInit() {
        },


        onEmpidF4Help: function () {
            // console.log("Inside F4 Help")
            if (!this.dialog) {
                this.dialog = sap.ui.xmlfragment(this.getView().getId(), "com.ak.sapui5app.fragments.EmpTable", this);
                this.getView().addDependent(this.dialog);
            }
            this.dialog.open();
        },

        onCloseF4Help: function () {
            this.dialog.close();
        },

        onRowSel: function (oEvent) {
            var empid = oEvent.getSource().getBindingContext().getObject().Empid;
            this.byId("oIpEmpid").setValue(empid);
            // this.dialog.close();
        },
        OnGoBack: function () {
            history.go(-1);
        },

        goToView16: function () {

            this.getOwnerComponent().getRouter().navTo("RouteView16")
        }

    });
});