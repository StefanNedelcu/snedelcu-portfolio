// Creates the resource group and everything the site needs.
// Deploy: az deployment sub create --location centralus --template-file infra/main.bicep
targetScope = 'subscription'

@description('Azure region for all resources. Limited to the regions that offer Static Web Apps; the site\'s files are served from a global network wherever it is.')
@allowed([
  'centralus'
  'eastus2'
  'westus2'
  'westeurope'
  'eastasia'
])
param location string = 'centralus'

@description('Name shared by all resources, after the resource type prefix.')
param name string = 'snedelcu-portfolio'

var tags = {
  project: name
}

resource group 'Microsoft.Resources/resourceGroups@2025-04-01' = {
  name: 'rg-${name}'
  location: location
  tags: tags
}

module resources 'resources.bicep' = {
  scope: group
  params: {
    location: location
    name: name
    tags: tags
  }
}

output resourceGroupName string = group.name
output staticWebAppName string = resources.outputs.staticWebAppName
output defaultHostname string = resources.outputs.defaultHostname
