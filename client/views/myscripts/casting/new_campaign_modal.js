
Template.newCampaignModal.helpers({



});

Template.newCampaignModal.events({
	'submit form': function(e) {
		e.preventDefault();
debugger;
		var scriptId = this._id;
        var chkDuplicate = $('input:checkbox[name=chkDuplicateCampaign]:checked').map(function() { return this.value; }).get();

		var objCampaign = {
			parentScriptId: scriptId,
			campaignName: $(e.target).find('[name=campaign-name]').val(),
            duplicateCampaign: chkDuplicate[0]
		}

        $('#modal-new-campaign').modal("hide");
        $('.modal-backdrop').remove();
		//first add new campaign script object
        Meteor.call('newCampaignScript', objCampaign,
		function(error, id) {
			if (error) {
				//display error to user
				throwError(error.reason);
			}
			else {
                objCampaign.campaignId = id;
                Meteor.call('newCampaignRoles', objCampaign,
        		function(error, id) {
        			if (error) {
        				//display error to user
        				throwError(error.reason);
        			}
        			else {
                        Router.go('myscriptCastingByRolesPage', {_id: objCampaign.campaignId});
        				return true;
        			}
        		});
				return true;
			}
		});
	}

});
