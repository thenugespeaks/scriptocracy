Template.customFilter.created = function () {
  this.filter = new ReactiveTable.Filter('custom-filter', []);
};


Template.customFilter.helpers({
    makeScrippetsMultiSelect: function(){

		var strTags = '<select id="scrippets-tags-filter-ms" class="scrippets-tags-filter-ms" multiple="multiple">';
			//calling util function to return dd items
			strTags = strTags + scrippetsTagsDDItems + '</select>';
			return new Handlebars.SafeString(strTags);
	}
});


Template.customFilter.events({
   "keyup .custom-filter-input, input .custom-filter-input": function (event, template) {
      var input = $(event.target).val();
      if (!_.isNaN(input)) {
        template.filter.set({'$regex': input, '$options' : 'i'});
      } else {
        template.filter.set("");
      }
  },
  'change #scrippets-tags-filter-ms': function (e) {
      var selScrippetTags = $('#scrippets-tags-filter-ms').val();
      Session.set('searchScrippetTags', selScrippetTags);
  },
  'click .chkScrippetTagClear': function (e) {
      Session.set('searchScrippetTags', '');
      $('.custom-filter-input').val('');

      //deselect MultiSelects
      resetMultiSelect('#scrippets-tags-filter-ms');
  }
});
