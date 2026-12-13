Feature: Ecommerce Validation
  @Regression
  Scenario: Placing an order
  Given a login with Ecommerce apllication with "priyankaindulkar032@gmail.com" and "Priyanka@6176"
    When Add "ZARA COAT 3" to cart
    Then Verify "ZARA COAT 3" is displayed in the cart
    When Enter Valid details and Place an order
    Then Verify that order is present in the orderHistory


    @Validation
    
  Scenario Outline: Error Validation
  Given a login with Ecommerce2 apllication with "<username>" and "<password>"
    Then Verify Error message is displayed

# parameterized below examples credentials should be used for login and it can be worked only when 
# "Scenario Outline" mentioned
    Examples:
    |username                     |password     |
    |priyankaindulkar032@gmail.com|Priyanka@6176|
    |Priya@123                    |Test@142     | 