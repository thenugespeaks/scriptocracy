Template.filterBar.events({
  
	'change .input-medium': function(e) {
		//e.preventDefault();
		//var locationName = $('select-location').val();
		var locationName = e.currentTarget.text;
		//var noteIDs = $('input[name=hdnNoteIDs]').attr('value');
		//var noteIDs = e.currentTarget.id;
	
		//var notesAttributes = noteIDs + "-" + oppNote;
		alert('editable-submit click' + locationName);

		//Meteor.call('submissionNotes', notesAttributes);
		return true;
	}
});