Opportunities2Controller = MeteorisController.extend({
    /* get subscribtion from server with parameter criteria, and sort/limit */
    subscriptions: function() {
        var sort = MeteorisGridView.getSorting();
        sort.limit = this.limit();

        console.log("inside Opportunities2Controller:subscriptions()");

        this.subscription = this.subs.subscribe('userData');
        console.log("subscribing to userData");
        this.subscription = this.subs.subscribe('users');
        console.log("subscribing to users");
        //this.subscription = this.subs.subscribe('user');
        this.subscription = this.subs.subscribe('opportunities', this.getCriteria(), sort);
        console.log("subscribing to opportunities");
        this.subscription = this.subs.subscribe('singleOpportunity', this.getCriteria());
        //this.subscription = this.subs.subscribe('singleOpportunity');
        console.log("subscribing to singleOpportunity");
        this.subscription = this.subs.subscribe('tags');
        console.log("subscribing to tags");
        this.subscription = this.subs.subscribe('myscripts');
        console.log("subscribing to myscripts");
        this.subscription = this.subs.subscribe('comments', this.params._id);
        console.log("subscribing to comments");

    },
    /* event searching data by user input with parameter */
    search: function(t) {

        Router.go('oppsIndex', {limit: this.limit()}, {query: "q=" + t.find('#search').value});
    },
    searchTags: function(t) {

      var d = new Date();
      d.setDate(d.getDate()-1);
      //Router.go('oppsIndex', {limit: this.limit()}, {query: "q=" + t.find('#search').value});
      Router.go('oppsIndex', {limit: this.limit()}, {query: "q=" + t});
      //return Opportunities.find({ $and: [{tags: t, deadline: {$gte: d}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}]});
    },
    searchCategory: function(t) {

      Router.go('oppsIndex', {limit: this.limit()}, {query: "q=" + t});
      //return Opportunities.find({ $and: [{tags: t, deadline: {$gte: d}},{ $or: [{userId: Meteor.userId()}, {createdByAdmin: '1'}]}]});
    },
    /* @override getCriteria */
    getCriteria: function() {
        var search = this.params.query.q ? this.params.query.q : "";
        var d = new Date();
        d.setDate(d.getDate()-1);

        var oppBlacklist = Meteor.user().oppBlacklist;

        if (oppBlacklist){

          return {
            _id: {$nin: oppBlacklist},
            deadline: {$gte: d},
              $or: [
                  {title: {$regex: search, $options: 'i'}},
                  {content: {$regex: search, $options: 'i'}},
                  {tags: {$regex: search, $options: 'i'}},
                  {category: {$regex: search, $options: 'i'}},
                  {location: {$regex: search, $options: 'i'}},
              ]
          };

        }
        else {

          return {
            deadline: {$gte: d},
              $or: [
                  {title: {$regex: search, $options: 'i'}},
                  {content: {$regex: search, $options: 'i'}},
                  {tags: {$regex: search, $options: 'i'}},
                  {category: {$regex: search, $options: 'i'}},
                  {location: {$regex: search, $options: 'i'}},
              ]
          };

        }

    },
    index: function() {
        
        var sort = MeteorisGridView.getSorting();
        sort.limit = this.limit();
        var models = Opportunities.find(this.getCriteria(), sort);

        //console.log(models.find({_id: 'qRckNqNYNTXvJMhth'}));

        return this.render('oppsIndex', {
            data: {
                ready: this.subscription.ready,
                isEmpty: models.count() === 0 ? true : false,
                models: models,
                hasMore: this.limit() == models.fetch().length ? this.route.path({limit: this.limit() + this.increment}) : null,
            }
        });
    },
    /*
    opportunity_page: function() {


      return this.render('opportunityPage', {
        data: {
          model: this._loadModel(this.getId()),
        }

      });
    },
    */
    view: function() {
        return this.render('oppsView', {
            data: {
                model: this._loadModel(this.getId()),
            }
        });
    },
    /* private get user input docs */
    _getDoc: function(t) {
        return {
            title: t.find('#title').value,
            content: t.find('#content').value,
        };
    },
    /* uploading file using cfs:fileSystem package + cfs:ejson */
    _uploadImage: function() {
        var imageId = null;
        var file = $('#image').get(0).files[0];
        if (file) {
            var image = Images.insert(file, function(err) {
                if (err) {
                    MeteorisFlash.set('danger', err.message);
                    throw new Meteor.Error(err);
                }
            });
            imageId = image._id;
        }

        return imageId;
    },
    /* event inserting data */
    insert: function(t) {
        if (this._post) {
            //uploading file using cfs:fileSystem package + cfs:ejson
            var imageId = this._uploadImage();

            //set inserted doc
            var doc = this._getDoc(t);
            doc.imageId = imageId;

            Opportunities.insert(doc, function(err, _id) {
                if (err) {
                    MeteorisFlash.set('danger', err.message);
                    throw new Meteor.Error(err);
                }
                MeteorisFlash.set('success', "Success Inserting Opportunities");
                Router.go('oppsView', {_id: _id});
            });
        }
        return this.render('oppsInsert', {});
    },
    /* event updating data */
    update: function(t) {
        var _id = this.getId();
        var model = this._loadModel(_id);

        if (this._post) {
            //uploading file using cfs:fileSystem package + cfs:ejson
            var imageId = this._uploadImage();

            //remove old image if user inputting new image
            if (imageId && model.imageId)
                Images.remove(model.imageId);

            //set updated doc
            var doc = this._getDoc(t);
            doc.imageId = imageId ? imageId : model.imageId;

            Opportunities.update(_id, {$set: doc}, function(err) {
                if (err) {
                    MeteorisFlash.set('danger', err.message);
                    throw new Meteor.Error(err);
                }
                MeteorisFlash.set('success', "Success Updating Posts");
            });
            Router.go('oppsView', {_id: _id});
        }
        return this.render('oppsUpdate', {
            data: {
                model: model,
            }
        });
    },
    /* event removing data by id */
    remove: function(_id) {
        Opportunities.remove(_id, function(err) {
            if (err) {
                MeteorisFlash.set('danger', err.message);
                throw new Meteor.Error(err);
            }
            MeteorisFlash.set('success', "Success Removing Posts");
        });
    },
    _loadModel: function(_id) {
        return Opportunities.findOne(_id);
    },
});
