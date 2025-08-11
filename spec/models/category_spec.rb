require 'rails_helper'

RSpec.describe Category, type: :model do
  describe "validations" do
    context "when name is present" do
      it "is valid" do
        # arrange
        category = Category.new(name: "Test Category")

        # act
        # assert
        expect(category).to be_valid
      end
    end

    context "when name is not present" do
      it "is not valid" do
        # arrange
        category = Category.new

        # act
        # assert
        expect(category).not_to be_valid
      end
    end
  end
end
