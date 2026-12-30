var datarestructor = datarestructor || require("../../src/js/datarestructor.js"); // supports vanilla js & npm

describe("datarestructor", function () {
  it("should create a new object if the given one doesn't exist", function () {
    var result = datarestructor.internalCreateIfNotExists(null);
    expect(result).toEqual({});
  });

  it("should use the given object if it exists", function () {
    var expectedExistingObject = {anytestproperty: 3};
    var result = datarestructor.internalCreateIfNotExists(expectedExistingObject);
    expect(result).toEqual(expectedExistingObject);
  });

  it("omits empty optional metadata only when requested, including in groups", function () {
    var description = new datarestructor.PropertyStructureDescriptionBuilder()
      .propertyPatternEqualMode().propertyPattern("a").groupName("items").groupPattern("x").build();
    var transform = new datarestructor.Transform([description]);
    var original = transform.processJson({a: 0});
    expect(original[0].index).toEqual([]);
    expect(original[0].category).toEqual("");
    var field = transform.setRemoveEmptyOptionalFields(true).processJson({a: 0})[0];
    [field, field.items[0]].forEach(function (item) {
      expect(item.value).toBe(0);
      expect(item.fieldName).toBe("a");
      expect(item.displayName).toBe("a");
      ["category", "type", "image", "abbreviation", "index"].forEach(function (key) {
        expect(key in item).toBe(false);
      });
    });
    expect(transform.processJson({a: [false]})[0].index).toEqual([0]);
    expect(transform.setRemoveEmptyOptionalFields(false).processJson({a: 0})).toEqual(original);
  });
});
