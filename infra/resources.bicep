@description('Azure region for the resources.')
param location string

@description('Name shared by all resources, after the resource type prefix.')
param name string

@description('Tags applied to every resource.')
param tags object

resource logs 'Microsoft.OperationalInsights/workspaces@2026-03-01' = {
  name: 'log-${name}'
  location: location
  tags: tags
  properties: {
    sku: {
      name: 'PerGB2018'
    }
    retentionInDays: 30
    workspaceCapping: {
      // Ingestion stops for the day after 0.1 GB, which keeps the workspace within the free
      // monthly allowance. Bicep has no decimal literals, so json() passes the number.
      dailyQuotaGb: json('0.1')
    }
  }
}

resource insights 'Microsoft.Insights/components@2020-02-02' = {
  name: 'appi-${name}'
  location: location
  tags: tags
  kind: 'web'
  properties: {
    Application_Type: 'web'
    WorkspaceResourceId: logs.id
    IngestionMode: 'LogAnalytics'
    // The browser SDK sends page views with the connection string, which needs local auth.
    DisableLocalAuth: false
    // Keep visitors' IP addresses masked.
    DisableIpMasking: false
  }
}

// No repository settings: GitHub Actions deploys with the site's deployment token.
resource site 'Microsoft.Web/staticSites@2025-03-01' = {
  name: 'stapp-${name}'
  location: location
  tags: tags
  sku: {
    name: 'Free'
    tier: 'Free'
  }
  properties: {
    stagingEnvironmentPolicy: 'Enabled'
    allowConfigFileUpdates: true
  }
}

output staticWebAppName string = site.name
output defaultHostname string = site.properties.defaultHostname
