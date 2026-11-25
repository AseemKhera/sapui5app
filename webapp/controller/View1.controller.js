sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.ak.sapui5app.controller.View1", {
        onInit() {
        },
        onPress1: function () {
            //alert("Hello World!");
            this.getOwnerComponent().getRouter().navTo("RouteView2")
        }
    });
});