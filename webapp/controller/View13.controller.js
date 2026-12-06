sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.ak.sapui5app.controller.View13", {
        onInit() {
        },

        OnGoBack: function () {
            history.go(-1);
        },

        goToView14: function () {

            this.getOwnerComponent().getRouter().navTo("RouteView14")
        }

    });
});