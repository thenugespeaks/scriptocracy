Template.opportunitiesList.helpers({
	opportunitiesWithRank: function(){
		this.opportunities.rewind();
		return this.opportunities.map(function(opportunities, index, cursor) {
			opportunities._rank = index;
			return opportunities;
		});
	},
	hasMoreOportunities: function() {
		this.opportunities.rewind();
		return Router.current().limit() == this.opportunities.fetch().length;
	},

	/*opportunities: function() {
		return Opportunities.find();
	}*/
	
});

