Template.oppEditModal.rendered = function() {
	this.$('.startdateedit').datetimepicker();
    this.$('.deadlineedit').datetimepicker();
};

Template.oppEditModal.helpers({
	OppToEdit: function(){
			var oppId = Session.get('oppEditId');
			return Opportunities.find({_id: oppId});
	},
	preselectOppCategory: function(category){
		//preselect dropdowns
		Meteor.defer(function() {
			$("#opp-category").val(category);
			console.log("preselectOppCategory: " + $("#opp-category option").length);
		});

	},
	preselectOppLocation: function(location){

	 	//preselect dropdowns
		Meteor.defer(function() {
			$("#opp-location").val(location);
			console.log("preselectOppLocation: " + $("#opp-location option").length);

			});
	},
	preCheckPrivate: function(isCreatedByAdmin){

		Meteor.defer(function() {
			if (isCreatedByAdmin == '0'){
				$('#privateOppEdit').prop('checked', true);
			}

		});


	},
	preCheckTags: function(tags){

	 	console.log("preCheckTags: " + tags);


		Meteor.defer(function() {

			if (tags != null)
			{
				if (tags.length > 0)
				{
					var arrTags = tags.toString().split(",");

					for (var i in arrTags) {
						var tagId = Tags.findOne({tagName: arrTags[i]},{_id: 1});
						console.log("setting tag id " + tagId['_id'] + "-"+arrTags[i]);
						$('#' + tagId['_id']).prop('checked', true);
					}
				}
			}

		});

	},
	getTags: function(){
		return Tags.find({},{sort: ["tagName", "asc"]});
	}

});


Template.oppEditModal.events({
	'submit form': function(e) {
		e.preventDefault();

		var currentOppId = Session.get('oppEditId');

		//format deadline date
		var startdate = $(e.target).find('[name=start-date-edit]').val();
		startdate = new Date(startdate);

		var deadline = $(e.target).find('[name=deadline-edit]').val();
		deadline = new Date(deadline);
		//deadline = Date.parse(deadline);
		//deadline = moment(deadline).format('YYYY-MM-DD HH:mm Z');
		var chkPrivateOppEdit = $('#privateOppEdit').is(':checked');
		var createdByAdmin = '0';
		if (chkPrivateOppEdit){
			createdByAdmin = '0';
		} else {
			createdByAdmin = '1';
		}
		debugger;

		var checkedTags = $('input:checkbox[name=tags]:checked').map(function() { return this.value; }).get();

		var oppProperties = {
			url: $(e.target).find('[name=url]').val(),
			title: $(e.target).find('[name=title]').val(),
			deadline: deadline,
			startdate: startdate,
			message: $(e.target).find('[name=message]').html(),
			//message: $('#message').html(),
			createdByAdmin: createdByAdmin,
			category: $(e.target).find('[name=opp-category]').val(),
			location: $(e.target).find('[name=opp-location]').val(),
			additionalInfo: $(e.target).find('[name=additional-info]').val(),
			tags: checkedTags

		}

		Meteor.call('opportunityUpdate', currentOppId, oppProperties,
			function(error, id) {
				if (error) {
					//display error to user
					MeteorisFlash.set('danger', error.message);
					throwError(error.reason);
				}
				else {
					$('#modal-opp-edit').modal("hide");
					MeteorisFlash.set('success', 'Record updated');
				}
			});

	},

	'click .delete': function(e) {
		e.preventDefault();

		if (confirm("Delete this opportunity?")) {
			var currentOppId = this._id;
			Opportunities.remove(currentOppId);
			Router.go('oppsIndex');
		}
	},
	'click .add-tag': function(e) {
		e.preventDefault();
		var tagName = $('input:text[name=add-tag]').val();
		console.log('tagName to add = ' + tagName);

		Tags.insert({
		tagName: tagName,
		isAdmin: 1
	});

	},
	'change #url': function(e) {
		e.preventDefault();
		var url = $('input:text[name=url]').val();
		console.log('url=' + url);
		Meteor.call('scrapeWebsite', url, function(error, results){

			if (error) {
				console.log("error: " + error);

			} else if (results.statusCode == 200){

				//var cleanHTML = CleanHTML(url, results.content);
				var cleanHTML = results.content;
				$('#message').html(cleanHTML);

			}
		});

	},
	'click .label-tags': function(e) {


		checkedTags = $('input:checkbox[name=tags]:checked').map(function() { return this.value; }).get();
		console.log('checked tags: ' + checkedTags);


		 $(e.target).find('[name=tags]').each(function () {
       var sThisVal = (this.checked ? $(this).val() : "");

  		});
	}
});
