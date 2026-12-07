sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.ak.sapui5app.controller.View14", {
        onInit() {
        },

        OnGoBack: function () {
            history.go(-1);
        },

        onSubmit: function () {
            var selBoxValue = this.byId("oSBName").getSelectedKey();
            var comboBoxValue = this.byId("oCBName").getSelectedKey();
            var MCBValue = this.byId("oMCBName").getSelectedKeys();
            var selIndex = this.byId("RBGName").getSelectedIndex();
        },

        onSelect: function () {
            var selBoxValue = this.byId("oSBName").getSelectedKey();
        },

        onCBSel: function () {
            var comboBoxValue = this.byId("oCBName").getSelectedKey();

        },

        onMCBSel: function () {
            var MCBValue = this.byId("oMCBName").getSelectedKeys();
        },

        onRBSel: function () {
            var selIndex = this.byId("RBGName").getSelectedIndex();
        },

        goToView15: function () {

            this.getOwnerComponent().getRouter().navTo("RouteView15")
        }

    });
});