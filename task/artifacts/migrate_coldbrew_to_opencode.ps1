[CmdletBinding()]
param(
    [string]$UserHome = 'C:\Users\27137'
)

$ErrorActionPreference = 'Stop'

function Convert-SecureStringToPlainText {
    param([Parameter(Mandatory)][Security.SecureString]$SecureString)

    $pointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($SecureString)
    try {
        return [Runtime.InteropServices.Marshal]::PtrToStringBSTR($pointer)
    }
    finally {
        [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($pointer)
    }
}

function Copy-Properties {
    param($Source)

    $target = [ordered]@{}
    if ($null -ne $Source) {
        foreach ($property in $Source.PSObject.Properties) {
            $target[$property.Name] = $property.Value
        }
    }
    return $target
}

function Get-ProviderSecretName {
    param([Parameter(Mandatory)][string]$ProviderId)

    switch ($ProviderId.ToLowerInvariant()) {
        'gemini' { return 'WUZU_GEMINI_API_KEY' }
        'anthropic' { return 'WUZU_ANTHROPIC_API_KEY' }
        default { return ('OPENCODE_{0}_API_KEY' -f ($ProviderId.ToUpperInvariant() -replace '[^A-Z0-9]', '_')) }
    }
}

function Convert-Provider {
    param(
        [Parameter(Mandatory)][string]$ProviderId,
        [Parameter(Mandatory)]$Source
    )

    $provider = [ordered]@{}
    if ($Source.package) {
        $provider.package = [string]$Source.package
    }
    elseif ($Source.npm) {
        $package = [string]$Source.npm
        if (-not $package.StartsWith('aisdk:')) {
            $package = "aisdk:$package"
        }
        $provider.package = $package
    }

    $sourceSettings = if ($Source.settings) { $Source.settings } else { $Source.options }
    $settings = Copy-Properties $sourceSettings
    if ($settings.Contains('apiKey')) {
        $secretName = Get-ProviderSecretName $ProviderId
        $currentValue = [string]$settings['apiKey']
        if ($currentValue -and -not $currentValue.StartsWith('{env:')) {
            [Environment]::SetEnvironmentVariable($secretName, $currentValue, 'User')
        }
        $settings['apiKey'] = "{env:$secretName}"
    }
    if ($settings.Count -gt 0) {
        $provider.settings = $settings
    }

    $models = [ordered]@{}
    if ($Source.models) {
        foreach ($modelProperty in $Source.models.PSObject.Properties) {
            $sourceModel = $modelProperty.Value
            $model = [ordered]@{}

            if ($sourceModel.name) { $model.name = [string]$sourceModel.name }

            $modelSettings = if ($sourceModel.settings) { $sourceModel.settings } else { $sourceModel.options }
            if ($modelSettings) { $model.settings = Copy-Properties $modelSettings }

            $capabilities = if ($sourceModel.capabilities) { $sourceModel.capabilities } else { $sourceModel.modalities }
            if ($capabilities) { $model.capabilities = Copy-Properties $capabilities }

            if ($sourceModel.variants) {
                if ($sourceModel.variants -is [Array]) {
                    $model.variants = @($sourceModel.variants)
                }
                else {
                    $variants = @()
                    foreach ($variantProperty in $sourceModel.variants.PSObject.Properties) {
                        $variants += [ordered]@{
                            id = $variantProperty.Name
                            settings = Copy-Properties $variantProperty.Value
                        }
                    }
                    $model.variants = $variants
                }
            }

            if ($sourceModel.limit) { $model.limit = Copy-Properties $sourceModel.limit }
            if ($sourceModel.cost) { $model.cost = Copy-Properties $sourceModel.cost }

            $models[$modelProperty.Name] = $model
        }
    }
    if ($models.Count -gt 0) {
        $provider.models = $models
    }

    return $provider
}

function New-AnthropicModel {
    param(
        [Parameter(Mandatory)][string]$Name,
        [Parameter(Mandatory)][string]$Effort
    )

    $variants = @()
    foreach ($level in @('low', 'medium', 'high', 'xhigh', 'max')) {
        $variants += [ordered]@{
            id = $level
            settings = [ordered]@{ effort = $level }
        }
    }

    return [ordered]@{
        name = $Name
        settings = [ordered]@{
            thinking = [ordered]@{ type = 'adaptive' }
            effort = $Effort
        }
        capabilities = [ordered]@{
            input = @('text', 'image', 'pdf')
            output = @('text')
        }
        variants = $variants
        limit = [ordered]@{
            context = 1000000
            output = 128000
        }
    }
}

$claudeRoot = Join-Path $UserHome '.claude'
$configRoot = Join-Path $UserHome '.config\opencode'
$configPath = Join-Path $configRoot 'opencode.json'
$coldbrewState = Join-Path $claudeRoot '.claude-pojia\state.json'

if (-not (Test-Path -LiteralPath $coldbrewState)) {
    throw "ColdBrew state is missing: $coldbrewState"
}
if (-not (Test-Path -LiteralPath $configPath)) {
    throw "OpenCode config is missing: $configPath"
}

$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$configBackup = "$configPath.bak-$stamp"
Copy-Item -LiteralPath $configPath -Destination $configBackup

$existing = Get-Content -Raw -Encoding UTF8 $configPath | ConvertFrom-Json
$sourceProviders = if ($existing.providers) { $existing.providers } else { $existing.provider }
$providers = [ordered]@{}
if ($sourceProviders) {
    foreach ($providerProperty in $sourceProviders.PSObject.Properties) {
        $providers[$providerProperty.Name] = Convert-Provider $providerProperty.Name $providerProperty.Value
    }
}

$anthropicSecretName = 'WUZU_ANTHROPIC_API_KEY'
$anthropicSecret = [Environment]::GetEnvironmentVariable($anthropicSecretName, 'User')
if ([string]::IsNullOrWhiteSpace($anthropicSecret)) {
    $secureSecret = Read-Host 'Enter WUZU Anthropic API key' -AsSecureString
    $anthropicSecret = Convert-SecureStringToPlainText $secureSecret
    if ([string]::IsNullOrWhiteSpace($anthropicSecret)) {
        throw 'Anthropic API key was empty.'
    }
    [Environment]::SetEnvironmentVariable($anthropicSecretName, $anthropicSecret, 'User')
}

$providers['anthropic'] = [ordered]@{
    package = 'aisdk:@ai-sdk/anthropic'
    settings = [ordered]@{
        baseURL = 'https://wuzuapi.com/v1'
        apiKey = '{env:WUZU_ANTHROPIC_API_KEY}'
    }
    models = [ordered]@{
        'claude-fable-5-2' = New-AnthropicModel 'Claude Fable 5.2' 'high'
        'claude-mythos-5-2' = New-AnthropicModel 'Claude Mythos 5.2' 'high'
        'claude-opus-5-5' = New-AnthropicModel 'Claude Opus 5.5' 'medium'
        'claude-sonnet-5-5' = New-AnthropicModel 'Claude Sonnet 5.5' 'high'
    }
}

$instructionsRoot = Join-Path $configRoot 'instructions\coldbrew'
$rulesTarget = Join-Path $instructionsRoot 'rules'
$commandsTarget = Join-Path $configRoot 'commands'
$agentsTarget = Join-Path $configRoot 'agents'
$skillsTarget = Join-Path $configRoot 'skills'

foreach ($directory in @($instructionsRoot, $rulesTarget, $commandsTarget, $agentsTarget, $skillsTarget)) {
    New-Item -ItemType Directory -Force -Path $directory | Out-Null
}

Copy-Item -LiteralPath (Join-Path $claudeRoot 'CLAUDE.md') -Destination (Join-Path $instructionsRoot 'memory.md') -Force

$ruleFiles = Get-ChildItem -LiteralPath (Join-Path $claudeRoot 'rules\claude-pojia') -Filter '*.md' -File
foreach ($ruleFile in $ruleFiles) {
    Copy-Item -LiteralPath $ruleFile.FullName -Destination (Join-Path $rulesTarget $ruleFile.Name) -Force
}

$skillNames = @('coldbrew-core', 'coldbrew-ishii', 'coldbrew-builder', 'coldbrew-research', 'coldbrew-creative')
foreach ($skillName in $skillNames) {
    $targetDirectory = Join-Path $skillsTarget $skillName
    New-Item -ItemType Directory -Force -Path $targetDirectory | Out-Null
    Copy-Item -LiteralPath (Join-Path $claudeRoot "skills\$skillName\SKILL.md") -Destination (Join-Path $targetDirectory 'SKILL.md') -Force
}

foreach ($commandName in @('coldbrew.md', 'coldbrew-status.md')) {
    Copy-Item -LiteralPath (Join-Path $claudeRoot "commands\$commandName") -Destination (Join-Path $commandsTarget $commandName) -Force
}

$agentSource = Get-Content -Raw -Encoding UTF8 (Join-Path $claudeRoot 'agents\coldbrew-ishii.md')
$agentSource = $agentSource -replace '(?m)^name:\s*.*\r?\n', ''
$agentSource = $agentSource -replace '(?m)^model:\s*inherit\r?\n', "mode: subagent`r`n"
[IO.File]::WriteAllText((Join-Path $agentsTarget 'coldbrew-ishii.md'), $agentSource, [Text.UTF8Encoding]::new($false))

$instructionEntries = @()
if ($existing.instructions) {
    $instructionEntries += @($existing.instructions)
}
$instructionEntries += (Join-Path $instructionsRoot 'memory.md').Replace('\', '/')
$instructionEntries += (Join-Path $rulesTarget '*.md').Replace('\', '/')
$instructionEntries = @($instructionEntries | Select-Object -Unique)

$output = [ordered]@{
    '$schema' = 'https://opencode.ai/config.json'
    providers = $providers
    instructions = $instructionEntries
}

foreach ($property in $existing.PSObject.Properties) {
    if ($property.Name -notin @('$schema', 'provider', 'providers', 'instructions')) {
        $output[$property.Name] = $property.Value
    }
}

$json = $output | ConvertTo-Json -Depth 100
[IO.File]::WriteAllText($configPath, "$json`r`n", [Text.UTF8Encoding]::new($false))

$managedFiles = @(
    (Join-Path $instructionsRoot 'memory.md'),
    (Join-Path $agentsTarget 'coldbrew-ishii.md'),
    (Join-Path $commandsTarget 'coldbrew.md'),
    (Join-Path $commandsTarget 'coldbrew-status.md')
)
$managedFiles += $ruleFiles | ForEach-Object { Join-Path $rulesTarget $_.Name }
$managedFiles += $skillNames | ForEach-Object { Join-Path $skillsTarget "$_\SKILL.md" }

$manifest = [ordered]@{
    schema = 1
    source = 'ColdBrew Studio v3.0.4'
    migrated_at = [DateTime]::UtcNow.ToString('o')
    config_backup = $configBackup
    providers = @($providers.Keys)
    instructions = $instructionEntries
    managed_files = [ordered]@{}
}
foreach ($file in $managedFiles) {
    $manifest.managed_files[$file] = (Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash
}

$manifestPath = Join-Path $configRoot '.coldbrew-migration.json'
$manifestJson = $manifest | ConvertTo-Json -Depth 20
[IO.File]::WriteAllText($manifestPath, "$manifestJson`r`n", [Text.UTF8Encoding]::new($false))

[PSCustomObject]@{
    ok = $true
    config = $configPath
    backup = $configBackup
    manifest = $manifestPath
    providers = @($providers.Keys)
    rules = $ruleFiles.Count
    skills = $skillNames.Count
    agents = 1
    commands = 2
    anthropic_secret = $anthropicSecretName
} | ConvertTo-Json -Depth 5
