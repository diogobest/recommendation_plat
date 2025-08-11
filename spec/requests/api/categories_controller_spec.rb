require "rails_helper"

describe Api::CategoriesController, type: :request do
  describe "GET #index" do
    context "when categories exist" do
      it "returns a successful response status" do
        # Arrange
        categories = create_list(:category, 2)

        # Act
        get api_categories_path

        # Assert
        expect(response.status).to eq(200)
        expect(response.body).to eq(categories.to_json)
      end

      context "when no categories exist" do
        it "returns a successful response status when there is no categories" do
          # Arrange
          # Act
          get api_categories_path

          # Assert
          expect(response.status).to eq(200)
          expect(response.body).to eq("[]")
        end
      end
    end
  end
end
