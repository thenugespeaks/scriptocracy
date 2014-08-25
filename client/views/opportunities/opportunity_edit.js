Template.opportunityEdit.helpers({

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
	loadTinyMCE: function(){
		
		$.getScript( "//tinymce.cachefly.net/4.1/tinymce.min.js" )
		  .done(function( script, textStatus ) {
		  	tinymce.init({
				    selector: "textarea"
				 });
		  	console.log("getscript done");
		    console.log( textStatus );
		  })
		  .fail(function( jqxhr, settings, exception ) {
		    console.log("getscript failed");
		});

	}
	
});


Template.opportunityEdit.events({
	'submit form': function(e) {
		e.preventDefault();

		var currentOppId = this._id;

		//format deadline date
		var deadline = $(e.target).find('[name=deadline]').val();
		deadline = new Date(deadline);
		//deadline = Date.parse(deadline);
		//deadline = moment(deadline).format('YYYY-MM-DD HH:mm Z');

		var checkedTags = $('input:checkbox[name=tags]:checked').map(function() { return this.value; }).get();

		var oppProperties = {
			url: $(e.target).find('[name=url]').val(),
			title: $(e.target).find('[name=title]').val(),
			deadline: deadline,
			message: $(e.target).find('[name=message]').val(),
			//message: $('#message').html(),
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
				Router.go('opportunityPage', {_id: currentOppId});
			}
		});
	},

	'click .delete': function(e) {
		e.preventDefault();

		if (confirm("Delete this opportunity?")) {
			var currentOppId = this._id;
			Opportunities.remove(currentOppId);
			Router.go('opportunitiesList');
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
	'click .label-tags': function(e) {

		
		checkedTags = $('input:checkbox[name=tags]:checked').map(function() { return this.value; }).get();
		console.log('checked tags: ' + checkedTags);


		 $(e.target).find('[name=tags]').each(function () {
       var sThisVal = (this.checked ? $(this).val() : "");
       
  		});
	}
});

