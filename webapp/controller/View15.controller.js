sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.ak.sapui5app.controller.View15", {
        onInit() {
        },

        OnGoBack: function () {
            history.go(-1);
        },

        goToView16: function () {

            this.getOwnerComponent().getRouter().navTo("RouteView16")
        }

    });
});