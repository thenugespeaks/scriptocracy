/*
Template.oppsEdit.events({
	'submit form': function(e) {
		e.preventDefault();

		var currentPostId = this._id;
		var postProperties = {
			url: $(e.target).find('[name=url]').val(),
			title: $(e.target).find('[name=title]').val()

		}

		Opportunities.update(currentPostId, {$set: postProperties}, function(error) {
			if (error) {
				//display the error to the user
				throw Error(error.reason);
			} else {
				Router.go('oppsPage', {_id: currentPostId});
			}
		});
	},

	'click .delete': function(e) {
		e.preventDefault();

		if (confirm("Delete this opportunity?")) {
			var currentPostId = this._id;
			Opportunities.remove(currentPostId);
			Router.go('oppsList');
		}
	}
});
*/
