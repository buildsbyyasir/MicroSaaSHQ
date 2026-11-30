import pytest
from app.domain import run_tool, run_analytics


def test_microsaashq_primary_tool():
    result = run_tool("idea_validation_score", {"problemSeverity":4,"marketSize":4,"differentiation":3,"willingnessToPay":4,"competition":3})
    assert isinstance(result, dict)
    assert result


def test_unknown_tool_is_rejected():
    with pytest.raises(ValueError):
        run_tool("unknown-tool", {})


def test_unknown_analytics_is_rejected():
    with pytest.raises(ValueError):
        run_analytics("unknown-action", {})


def test_project_analytics():
    result = run_analytics("keyword-clusters", {"keywords":["crm for dentists","sales crm software","invoice generator","online invoice tool","appointment booking app","salon booking software"]})
    assert len(result["clusters"]) >= 2
