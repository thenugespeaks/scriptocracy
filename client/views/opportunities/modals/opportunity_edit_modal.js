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
	},
	loadTinyMCE: function(oppNote){

            Meteor.defer(function() {
                tinymce.init({
                        selector: "textarea",
                         toolbar: false,
                         statusbar: false,
                         height: 300,
                            plugins: "link",
                            relative_urls: false,
                            remove_script_host: false
                     });
                tinymce.activeEditor.setContent(oppNote);

            });
	}

});


Template.oppEditModal.events({
	'submit form': function(e) {
		e.preventDefault();

		var currentOppId = Session.get('oppEditId');

		//format deadline date
		var deadline = $(e.target).find('[name=deadline]').val();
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

		var checkedTags = $('input:checkbox[name=tags]:checked').map(function() { return this.value; }).get();

		var oppProperties = {
			url: $(e.target).find('[name=url]').val(),
			title: $(e.target).find('[name=title]').val(),
			deadline: deadline,
			message: $(e.target).find('[name=message]').val(),
			//message: $('#message').html(),
			createdByAdmin: createdByAdmin,
			category: $(e.target).find('[name=opp-category]').val(),
			location: $(e.target).find('[name=opp-location]').val(),
			additionalInfo: $(e.target).find('[name=additional-info]').val(),
			tags: checkedTags

		}


		//console.log("message = " + $(e.target).find('[name=message]').val());

		Opportunities.update(currentOppId, {$set: oppProperties}, function(error) {
			if (error) {
				//display the error to the user
				throw Error(error.reason);
			} else {
				$('#modal-opp-edit').modal("hide");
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
				//console.log(results.content);

				tinyMCE.activeEditor.settings.document_base_url = url;
				tinyMCE.activeEditor.baseURI = url;

				//var cleanHTML = CleanHTML(url, results.content);
				var cleanHTML = results.content;
				tinyMCE.activeEditor.setContent(cleanHTML);

				//don't set title on edit
				/*
				var xmlString = cleanHTML;
				parser = new DOMParser();
				doc = parser.parseFromString(xmlString, "text/html");
				var title = doc.getElementsByTagName('title');

				if (title.length > 0) {

					$('input[name=title]').val(title[0].innerText.trim());

				}
				*/

			}

			//var content = JSON.parse(results.data);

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
